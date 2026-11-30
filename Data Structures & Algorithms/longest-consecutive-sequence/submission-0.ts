class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        const numSet = new Set<number>(nums);
                let longestStreak = 0;

                        for (const num of numSet) {
                                    // Only start counting if `num` is the beginning of a sequence
                                                if (!numSet.has(num - 1)) {
                                                                let currentNum = num;
                                                                                let currentStreak = 1;

                                                                                                while (numSet.has(currentNum + 1)) {
                                                                                                                    currentNum++;
                                                                                                                                        currentStreak++;
                                                                                                                                                        }

                                                                                                                                                                        if (currentStreak > longestStreak) {
                                                                                                                                                                                            longestStreak = currentStreak;
                                                                                                                                                                                                            }
                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                        return longestStreak;
                                                                                                                                                                                                                                        
    }
}
