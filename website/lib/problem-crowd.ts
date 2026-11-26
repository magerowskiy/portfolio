export type CrowdPerson = {
  x: number;
  depth: number;
  direction: 1 | -1;
  speed: number;
  pace: number;
  phase: number;
  thinkingUntil: number;
};

/** Stable starting positions keep the crowd consistent across mounts. */
export function createCrowd(count: number): CrowdPerson[] {
  return Array.from({ length: count }, (_, index) => ({
    x: ((index * 0.61803398875) % 1) * 1.2 - 0.1,
    depth: ((index * 17) % 31) / 30,
    direction: index % 2 === 0 ? 1 : -1,
    speed: 24 + ((index * 13) % 27),
    pace: 1,
    phase: index * 1.7,
    thinkingUntil: 0,
  }));
}

export function advancePerson(person: CrowdPerson, width: number, dt: number, now: number) {
  if (width <= 0) return;
  const targetPace = person.thinkingUntil > now ? 0.25 : 1;
  person.pace += (targetPace - person.pace) * Math.min(1, dt * 5);
  person.x += (person.direction * person.speed * person.pace * dt) / width;
  if (person.x > 1.3) person.x = -0.3;
  if (person.x < -0.3) person.x = 1.3;
}

/** Keep one readable thought on screen, then move on to another person. */
export function findThinker(crowd: CrowdPerson[], width: number, now: number, start: number) {
  if (width <= 0 || crowd.some((person) => person.thinkingUntil > now)) return -1;
  const margin = Math.min(0.35, 120 / width);
  for (let step = 0; step < crowd.length; step++) {
    const index = (start + step) % crowd.length;
    const person = crowd[index];
    const futureX = person.x + (person.direction * person.speed * 1.3) / width;
    if (person.depth >= 0.25 && person.x >= margin && person.x <= 1 - margin && futureX >= margin && futureX <= 1 - margin) return index;
  }
  return -1;
}
