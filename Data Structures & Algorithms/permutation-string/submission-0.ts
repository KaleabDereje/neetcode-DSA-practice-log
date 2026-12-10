class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1: string, s2: string): boolean {
     if (s1.length > s2.length) return false;

        const s1Count = new Array<number>(26).fill(0);
        const s2Count = new Array<number>(26).fill(0);

        // Initialize frequency counts for s1 and the first window of s2
        for (let i = 0; i < s1.length; i++) {
            s1Count[s1.charCodeAt(i) - 97]++;
            s2Count[s2.charCodeAt(i) - 97]++;
        }

        // Count how many of the 26 letters currently have identical frequencies
        let matches = 0;
        for (let i = 0; i < 26; i++) {
            if (s1Count[i] === s2Count[i]) {
                matches++;
            }
        }

        // Slide the fixed-size window across s2
        let left = 0;
        for (let right = s1.length; right < s2.length; right++) {
            if (matches === 26) return true;

            // Add incoming right character
            const rightIdx = s2.charCodeAt(right) - 97;
            s2Count[rightIdx]++;
            if (s2Count[rightIdx] === s1Count[rightIdx]) {
                matches++;
            } else if (s2Count[rightIdx] - 1 === s1Count[rightIdx]) {
                matches--;
            }

            // Remove outgoing left character
            const leftIdx = s2.charCodeAt(left) - 97;
            s2Count[leftIdx]--;
            if (s2Count[leftIdx] === s1Count[leftIdx]) {
                matches++;
            } else if (s2Count[leftIdx] + 1 === s1Count[leftIdx]) {
                matches--;
            }

            left++;
        }

        return matches === 26;   
    }
}
