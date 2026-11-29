class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s: string, k: number): number {
        const counts = new Array<number>(26).fill(0);
                let left = 0;
                        let maxFreq = 0;
                                let maxLength = 0;

                                        for (let right = 0; right < s.length; right++) {
                                                    const rightIdx = s.charCodeAt(right) - 65;
                                                                counts[rightIdx]++;

                                                                            // Track the highest frequency of any single character in the window
                                                                                        if (counts[rightIdx] > maxFreq) {
                                                                                                        maxFreq = counts[rightIdx];
                                                                                                                    }

                                                                                                                                // If replacements needed exceed k, shrink the window from the left
                                                                                                                                            while (right - left + 1 - maxFreq > k) {
                                                                                                                                                            const leftIdx = s.charCodeAt(left) - 65;
                                                                                                                                                                            counts[leftIdx]--;
                                                                                                                                                                                            left++;
                                                                                                                                                                                                        }

                                                                                                                                                                                                                    const currentLength = right - left + 1;
                                                                                                                                                                                                                                if (currentLength > maxLength) {
                                                                                                                                                                                                                                                maxLength = currentLength;
                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                            return maxLength;
    }
}
