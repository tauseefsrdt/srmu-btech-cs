import { getPublicCoreData } from './coreServicesApi'

export interface ActiveProgram {
  academicProgramId: number
  name: string
}

function isActiveProgram(value: unknown): value is ActiveProgram {
  if (typeof value !== 'object' || value === null) return false

  return (
    'academicProgramId' in value &&
    typeof value.academicProgramId === 'number' &&
    'name' in value &&
    typeof value.name === 'string'
  )
}

export function isBTechComputerScience(program: ActiveProgram): boolean {
  return (
    /\bB\.?\s*Tech\b/i.test(program.name) &&
    (/\bCSE\b/i.test(program.name) || /Computer Science/i.test(program.name))
  )
}

export async function getActiveBTechCsePrograms(
  careerId: string,
  signal?: AbortSignal,
): Promise<ActiveProgram[]> {
  const data = await getPublicCoreData(
    `getAllActiveProgram/${encodeURIComponent(careerId)}`,
    signal,
  )

  if (!Array.isArray(data) || !data.every(isActiveProgram)) {
    throw new Error('Admissions service returned an unexpected programs response.')
  }

  return data.filter(isBTechComputerScience)
}
