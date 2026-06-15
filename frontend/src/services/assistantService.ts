import { apiClient } from './apiClient'
import type { AssistantRequest, AssistantResponse } from '../types/assistant'

export const assistantService = {
  respond(request: AssistantRequest): Promise<AssistantResponse> {
    return apiClient.post<AssistantResponse, AssistantRequest>(
      '/api/assistant/respond',
      request,
    )
  },
}
