import { useMutation } from '@tanstack/react-query'
import { assistantService } from '../services/assistantService'
import type { AssistantRequest } from '../types/assistant'

export function useAssistantResponse() {
  return useMutation({
    mutationFn: (request: AssistantRequest) => assistantService.respond(request),
  })
}
