export const canAddSubject = (user: any, currentSubjectCount: number) => {
  if (user?.isPremium) return true;
  return currentSubjectCount < 10;
};

export const canAddTask = (user: any, currentTaskCount: number) => {
  if (user?.isPremium) return true;
  return currentTaskCount < 10;
};