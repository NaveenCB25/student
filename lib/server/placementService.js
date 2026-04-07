/**
 * @param {import('@/types/study').PlacementInput} profile
 * @returns {import('@/types/study').PlacementResult}
 */
export function evaluatePlacementProfile({ cgpa, projects, internships, leetcode, mockInterviewScore }) {
  let score = 0;
  const feedback = [];

  const cgpaNum = Number(cgpa) || 0;
  if (cgpaNum >= 8.5) { score += 40; feedback.push('Excellent CGPA.'); }
  else if (cgpaNum >= 7.5) { score += 30; feedback.push('Good CGPA, but aim higher for top-tier companies.'); }
  else if (cgpaNum >= 6.5) { score += 20; feedback.push('Average CGPA. You will need strong skills to compensate.'); }
  else { score += 10; feedback.push('Low CGPA. Focus heavily on DSA and projects.'); }

  const projectsNum = Number(projects) || 0;
  if (projectsNum >= 3) { score += 20; feedback.push('Great project portfolio.'); }
  else if (projectsNum >= 1) { score += 10; feedback.push('Decent projects. Try adding a full-stack or complex project.'); }
  else { feedback.push('You need to build some projects to strengthen your profile.'); }

  const internshipsNum = Number(internships) || 0;
  if (internshipsNum > 0) { score += 15; feedback.push('Internship experience gives you a strong edge.'); }
  else { feedback.push('Consider applying for internships to gain real-world experience.'); }

  const leetcodeNum = Number(leetcode) || 0;
  if (leetcodeNum >= 300) { score += 15; feedback.push('Excellent DSA problem-solving skills.'); }
  else if (leetcodeNum >= 100) { score += 10; feedback.push('Good regular DSA practice.'); }
  else { feedback.push('Solve more LeetCode problems to prepare for coding rounds.'); }

  const interviewNum = Number(mockInterviewScore) || 0;
  score += (interviewNum / 10) * 10;
  if (interviewNum < 7) {
    feedback.push('Improve communication and core CS fundamentals for interviews.');
  }

  const confidence = Math.round(score);
  return {
    result: confidence >= 70 ? 'Placed' : 'Not Placed',
    confidence,
    feedback,
  };
}
