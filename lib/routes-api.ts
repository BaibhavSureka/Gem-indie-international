/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Utility functions for route calculation and AI-powered travel recommendations
 * using Google Directions API and Gemini API
 */

import { GoogleGenAI } from '@google/genai';

export interface RouteWaypoint {
  location: string;
  stopover?: boolean;
}

export interface RouteRequest {
  origin: string;
  destination: string;
  travelMode?: 'DRIVE' | 'WALK' | 'BICYCLE' | 'TRANSIT' | 'TWO_WHEELER';
  waypoints?: RouteWaypoint[];
  optimizeRoute?: boolean;
  language?: string;
}

export interface RouteStep {
  instruction: string;
  distance: string;
  duration: string;
}

export interface RouteLeg {
  startAddress: string;
  endAddress: string;
  distance: {
    text: string;
    value: number; // in meters
  };
  duration: {
    text: string;
    value: number; // in seconds
  };
  steps: RouteStep[];
}

export interface RouteResponse {
  success: boolean;
  distance?: string;
  distanceValue?: number; // in meters
  duration?: string;
  durationValue?: number; // in seconds
  polyline?: string;
  legs?: RouteLeg[];
  bounds?: {
    northeast: { lat: number; lng: number };
    southwest: { lat: number; lng: number };
  };
  recommendations?: string;
  error?: string;
}

/**
 * Calculate route using Google Directions API
 */
export async function calculateRoute(
  request: RouteRequest,
): Promise<RouteResponse> {
  const apiKey = process.env.API_KEY;

  if (!apiKey) {
    return {
      success: false,
      error: 'API key is not configured',
    };
  }

  try {
    // Build the Directions API request URL
    const params = new URLSearchParams({
      origin: request.origin,
      destination: request.destination,
      mode: (request.travelMode || 'DRIVE').toLowerCase(),
      key: apiKey,
    });

    // Add waypoints if provided
    if (request.waypoints && request.waypoints.length > 0) {
      const waypointsStr = request.waypoints
        .map(wp => `${wp.stopover !== false ? '' : 'via:'}${wp.location}`)
        .join('|');
      params.append('waypoints', waypointsStr);
    }

    // Add route optimization
    if (request.optimizeRoute) {
      params.append('optimize', 'true');
    }

    // Add language preference
    if (request.language) {
      params.append('language', request.language);
    }

    const url = `https://maps.googleapis.com/maps/api/directions/json?${params.toString()}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.status !== 'OK') {
      return {
        success: false,
        error: `Directions API error: ${data.status}${data.error_message ? ` - ${data.error_message}` : ''}`,
      };
    }

    const route = data.routes[0];
    if (!route) {
      return {
        success: false,
        error: 'No route found',
      };
    }

    // Calculate total distance and duration
    let totalDistance = 0;
    let totalDuration = 0;

    const legs: RouteLeg[] = route.legs.map((leg: any) => {
      totalDistance += leg.distance.value;
      totalDuration += leg.duration.value;

      return {
        startAddress: leg.start_address,
        endAddress: leg.end_address,
        distance: leg.distance,
        duration: leg.duration,
        steps: leg.steps.map((step: any) => ({
          instruction: step.html_instructions?.replace(/<[^>]*>/g, '') || '',
          distance: step.distance.text,
          duration: step.duration.text,
        })),
      };
    });

    return {
      success: true,
      distance: formatDistance(totalDistance),
      distanceValue: totalDistance,
      duration: formatDuration(totalDuration),
      durationValue: totalDuration,
      polyline: route.overview_polyline.points,
      legs,
      bounds: route.bounds,
    };
  } catch (error) {
    console.error('Route calculation error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
}

/**
 * Generate AI-powered travel recommendations for a route using Gemini
 */
export async function generateRouteRecommendations(
  request: RouteRequest,
  routeData: RouteResponse,
  personaPrompt?: string,
): Promise<string> {
  const apiKey = process.env.API_KEY;

  if (!apiKey) {
    return 'Unable to generate recommendations: API key not configured.';
  }

  try {
    const genAI = new GoogleGenAI({ apiKey });

    // Build context for the AI
    const prompt = `
Route Information:
- From: ${request.origin}
- To: ${request.destination}
- Travel Mode: ${request.travelMode || 'DRIVE'}
- Distance: ${routeData.distance}
- Duration: ${routeData.duration}
${request.waypoints ? `- Waypoints: ${request.waypoints.map(w => w.location).join(', ')}` : ''}

Generate 3-5 practical travel recommendations for this route. Consider:
- Best time to travel (avoiding traffic/crowds)
- Transportation tips specific to the mode of travel
- Notable stops or rest areas along the way
- Budget considerations (tolls, fuel, tickets)
- Safety and security tips
- Cultural or practical insights

Keep recommendations concise and actionable. Format as a bulleted list.
`;

    const systemInstruction = personaPrompt
      ? `${personaPrompt.substring(0, 500)}\n\nProvide travel recommendations in character according to this persona.`
      : 'You are a helpful travel assistant providing practical route recommendations.';

    const apiRequest = {
      model: 'gemini-2.0-flash-exp',
      contents: prompt,
      config: {
        systemInstruction,
      },
    };

    const response = await genAI.models.generateContent(apiRequest);
    const text = response?.candidates?.[0]?.content?.parts?.[0]?.text;
    return text || 'No recommendations available at this time.';
  } catch (error) {
    console.error('Recommendation generation error:', error);
    return 'Unable to generate recommendations due to an error.';
  }
}

/**
 * Format distance from meters to human-readable string
 */
function formatDistance(meters: number): string {
  if (meters < 1000) {
    return `${Math.round(meters)} m`;
  }
  const km = meters / 1000;
  return `${km.toFixed(1)} km`;
}

/**
 * Format duration from seconds to human-readable string
 */
function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
}
