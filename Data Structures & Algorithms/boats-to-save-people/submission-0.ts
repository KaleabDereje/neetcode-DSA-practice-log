class Solution {
    /**
     * @param {number[]} people
     * @param {number} limit
     * @return {number}
     */
    numRescueBoats(people: number[], limit: number): number {
        // Step 1: Sort weights in ascending order
                people.sort((a, b) => a - b);

                        let left = 0;
                                let right = people.length - 1;
                                        let boats = 0;

                                                // Step 2: Greedily pair heaviest with lightest using <= instead of <
                                                        // so a single remaining middle person still gets a boat
                                                                while (left <= right) {
                                                                            if (people[left] + people[right] <= limit) {
                                                                                            left++;
                                                                                                        }
                                                                                                                    right--;
                                                                                                                                boats++;
                                                                                                                                        }

                                                                                                                                                return boats;
    }
}
