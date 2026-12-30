export type ZoneName = 'Innovation Lab' | 'Command Center' | 'Ocean Lounge'

export type Zone = {
  id: 'innovation-lab' | 'command-center' | 'ocean-lounge'
  name: ZoneName
  detail: string
  position: [number, number, number]
  building: {
    width: number
    height: number
    color: string
  }
  camera: {
    target: [number, number, number]
    position: [number, number, number]
  }
  rooms: {
    id: string
    name: string
    purpose: string
  }[]
}

export const zones: Zone[] = [
  {
    id: 'innovation-lab',
    name: 'Innovation Lab',
    detail: 'A future home for experiments, prototypes, and new ideas.',
    position: [-4.2, 0.05, -1.2],
    building: { width: 3.1, height: 2.4, color: '#b8d8cc' },
    camera: { target: [-4.2, 1.1, -1.2], position: [5.8, 7.5, 10.8] },
    rooms: [
      { id: 'research', name: 'AI Research', purpose: 'Explore ideas and experiments.' },
      { id: 'development', name: 'Development Studio', purpose: 'Build and test new projects.' },
      { id: 'creative', name: 'Creative Workshop', purpose: 'Create visual and media work.' },
    ],
  },
  {
    id: 'command-center',
    name: 'Command Center',
    detail: 'The operational heart of the headquarters.',
    position: [0, 0.05, -1.4],
    building: { width: 4.1, height: 4.1, color: '#d8e6d8' },
    camera: { target: [0, 1.8, -1.4], position: [11, 9.8, 10.6] },
    rooms: [
      { id: 'agent-management', name: 'Agent Management', purpose: 'Coordinate AI agents and their tasks.' },
      { id: 'operations', name: 'Operations', purpose: 'Monitor systems and workflows.' },
      { id: 'projects', name: 'Project Monitoring', purpose: 'Track active projects and milestones.' },
    ],
  },
  {
    id: 'ocean-lounge',
    name: 'Ocean Lounge',
    detail: 'A quiet place to think, recharge, and connect.',
    position: [4.1, 0.05, -1.1],
    building: { width: 3.0, height: 2.3, color: '#b7d5ca' },
    camera: { target: [4.1, 1.05, -1.1], position: [14, 7.4, 10.9] },
    rooms: [
      { id: 'social-space', name: 'Social Space', purpose: 'A relaxed place to connect.' },
      { id: 'meeting-room', name: 'Meeting Room', purpose: 'Plan and discuss ideas.' },
      { id: 'community-hub', name: 'Community Hub', purpose: 'Share progress and inspiration.' },
    ],
  },
]
