import { SeedQuestion } from './types';

// Topics: Two Pointers, Sliding Window, Linked List, Stack (12 questions)
export const pointersWindowQuestions: SeedQuestion[] = [
  // ===================== TWO POINTERS =====================
  {
    title: 'Valid Palindrome',
    slug: 'valid-palindrome',
    topic: 'Two Pointers',
    pattern: 'Opposite-End Two Pointers',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/valid-palindrome/',
    problemStatement:
      'A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Given a string `s`, return `true` if it is a palindrome, or `false` otherwise.',
    constraints: ['1 <= s.length <= 2 * 10^5', 's consists only of printable ASCII characters.'],
    examples: [
      {
        input: 's = "A man, a plan, a canal: Panama"',
        output: 'true',
        explanation: '"amanaplanacanalpanama" is a palindrome.',
      },
      {
        input: 's = "race a car"',
        output: 'false',
        explanation: '"raceacar" is not a palindrome.',
      },
    ],
    bruteForce: {
      approach: 'Filter, Reverse, Compare',
      explanation:
        'Build a cleaned lowercase string containing only alphanumeric characters, reverse a copy of it, and compare both strings.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      code: {
        cpp: `class Solution {
public:
    bool isPalindrome(string s) {
        string clean;
        for (char c : s) {
            if (isalnum(c)) clean += tolower(c);
        }
        string rev = clean;
        reverse(rev.begin(), rev.end());
        return clean == rev;
    }
};`,
        java: `class Solution {
    public boolean isPalindrome(String s) {
        StringBuilder sb = new StringBuilder();
        for (char c : s.toCharArray()) {
            if (Character.isLetterOrDigit(c)) sb.append(Character.toLowerCase(c));
        }
        String clean = sb.toString();
        return clean.equals(sb.reverse().toString());
    }
}`,
        python: `class Solution:
    def isPalindrome(self, s: str) -> bool:
        clean = [c.lower() for c in s if c.isalnum()]
        return clean == clean[::-1]`,
      },
    },
    optimized: {
      approach: 'In-Place Opposite-End Pointers',
      explanation:
        'Use `left` starting at 0 and `right` at `n-1`. Skip non-alphanumeric characters on either side and compare lowercase values directly without allocating a new string.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    bool isPalindrome(string s) {
        int l = 0, r = (int)s.size() - 1;
        while (l < r) {
            while (l < r && !isalnum(s[l])) l++;
            while (l < r && !isalnum(s[r])) r--;
            if (tolower(s[l]) != tolower(s[r])) return false;
            l++; r--;
        }
        return true;
    }
};`,
        java: `class Solution {
    public boolean isPalindrome(String s) {
        int l = 0, r = s.length() - 1;
        while (l < r) {
            while (l < r && !Character.isLetterOrDigit(s.charAt(l))) l++;
            while (l < r && !Character.isLetterOrDigit(s.charAt(r))) r--;
            if (Character.toLowerCase(s.charAt(l)) != Character.toLowerCase(s.charAt(r))) return false;
            l++; r--;
        }
        return true;
    }
}`,
        python: `class Solution:
    def isPalindrome(self, s: str) -> bool:
        l, r = 0, len(s) - 1
        while l < r:
            while l < r and not s[l].isalnum():
                l += 1
            while l < r and not s[r].isalnum():
                r -= 1
            if s[l].lower() != s[r].lower():
                return False
            l += 1
            r -= 1
        return True`,
      },
    },
  },
  {
    title: 'Container With Most Water',
    slug: 'container-with-most-water',
    topic: 'Two Pointers',
    pattern: 'Greedy Pointer Shrinking',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/container-with-most-water/',
    problemStatement:
      'You are given an integer array `height` of length `n`. There are `n` vertical lines drawn at each index with height `height[i]`. Find two lines that together with the x-axis form a container that holds the most water. Return the maximum area.',
    constraints: ['2 <= height.length <= 10^5', '0 <= height[i] <= 10^4'],
    examples: [
      {
        input: 'height = [1, 8, 6, 2, 5, 4, 8, 3, 7]',
        output: '49',
        explanation: 'Lines at indices 1 (height 8) and 8 (height 7) form area min(8,7) * (8-1) = 49.',
      },
      {
        input: 'height = [1, 1]',
        output: '1',
        explanation: 'Only pair gives min(1, 1) * 1 = 1.',
      },
    ],
    bruteForce: {
      approach: 'Try All Pairs of Lines',
      explanation:
        'Check every pair `(i, j)` and calculate `min(height[i], height[j]) * (j - i)`. Return the maximum.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    int maxArea(vector<int>& height) {
        int best = 0;
        for (int i = 0; i < height.size(); i++) {
            for (int j = i + 1; j < height.size(); j++) {
                best = max(best, min(height[i], height[j]) * (j - i));
            }
        }
        return best;
    }
};`,
        java: `class Solution {
    public int maxArea(int[] height) {
        int best = 0;
        for (int i = 0; i < height.length; i++) {
            for (int j = i + 1; j < height.length; j++) {
                best = Math.max(best, Math.min(height[i], height[j]) * (j - i));
            }
        }
        return best;
    }
}`,
        python: `class Solution:
    def maxArea(self, height: list[int]) -> int:
        best = 0
        n = len(height)
        for i in range(n):
            for j in range(i + 1, n):
                best = max(best, min(height[i], height[j]) * (j - i))
        return best`,
      },
    },
    optimized: {
      approach: 'Shrink From Shorter Wall',
      explanation:
        'Start with widest container (`l = 0, r = n - 1`). Area is bounded by the shorter wall, so moving the taller wall can never increase area while width shrinks. Always move the pointer at the shorter height inward.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    int maxArea(vector<int>& height) {
        int l = 0, r = (int)height.size() - 1, best = 0;
        while (l < r) {
            best = max(best, min(height[l], height[r]) * (r - l));
            if (height[l] < height[r]) l++;
            else r--;
        }
        return best;
    }
};`,
        java: `class Solution {
    public int maxArea(int[] height) {
        int l = 0, r = height.length - 1, best = 0;
        while (l < r) {
            best = Math.max(best, Math.min(height[l], height[r]) * (r - l));
            if (height[l] < height[r]) l++;
            else r--;
        }
        return best;
    }
}`,
        python: `class Solution:
    def maxArea(self, height: list[int]) -> int:
        l, r, best = 0, len(height) - 1, 0
        while l < r:
            best = max(best, min(height[l], height[r]) * (r - l))
            if height[l] < height[r]:
                l += 1
            else:
                r -= 1
        return best`,
      },
    },
  },
  {
    title: '3Sum',
    slug: '3sum',
    topic: 'Two Pointers',
    pattern: 'Sort + Fix One + Two Pointers',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/3sum/',
    problemStatement:
      'Given an integer array `nums`, return all unique triplets `[nums[i], nums[j], nums[k]]` such that `i != j`, `i != k`, `j != k`, and `nums[i] + nums[j] + nums[k] == 0`. The solution set must not contain duplicate triplets.',
    constraints: ['3 <= nums.length <= 3000', '-10^5 <= nums[i] <= 10^5'],
    examples: [
      {
        input: 'nums = [-1, 0, 1, 2, -1, -4]',
        output: '[[-1, -1, 2], [-1, 0, 1]]',
        explanation: 'Distinct triplets summing to zero are [-1, -1, 2] and [-1, 0, 1].',
      },
      {
        input: 'nums = [0, 1, 1]',
        output: '[]',
        explanation: 'No triplet sums to 0.',
      },
    ],
    bruteForce: {
      approach: 'Triple Nested Loops + Set',
      explanation:
        'Check every `(i, j, k)` triplet. When sum equals 0, sort the triplet and insert into a set to remove duplicates.',
      timeComplexity: 'O(n^3)',
      spaceComplexity: 'O(m) for unique triplets',
      code: {
        cpp: `class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        set<vector<int>> unique;
        int n = nums.size();
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                for (int k = j + 1; k < n; k++) {
                    if (nums[i] + nums[j] + nums[k] == 0) {
                        vector<int> t = {nums[i], nums[j], nums[k]};
                        sort(t.begin(), t.end());
                        unique.insert(t);
                    }
                }
            }
        }
        return vector<vector<int>>(unique.begin(), unique.end());
    }
};`,
        java: `class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        Set<List<Integer>> unique = new HashSet<>();
        int n = nums.length;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                for (int k = j + 1; k < n; k++) {
                    if (nums[i] + nums[j] + nums[k] == 0) {
                        List<Integer> t = Arrays.asList(nums[i], nums[j], nums[k]);
                        Collections.sort(t);
                        unique.add(t);
                    }
                }
            }
        }
        return new ArrayList<>(unique);
    }
}`,
        python: `class Solution:
    def threeSum(self, nums: list[int]) -> list[list[int]]:
        unique = set()
        n = len(nums)
        for i in range(n):
            for j in range(i + 1, n):
                for k in range(j + 1, n):
                    if nums[i] + nums[j] + nums[k] == 0:
                        unique.add(tuple(sorted((nums[i], nums[j], nums[k]))))
        return [list(t) for t in unique]`,
      },
    },
    optimized: {
      approach: 'Sort + Two Pointers With Duplicate Skipping',
      explanation:
        'Sort the array. Fix index `i` (skipping duplicate values). Use two pointers `l = i + 1` and `r = n - 1` to find pairs summing to `-nums[i]`. Skip duplicate `l` and `r` values after recording a match.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1) extra space',
      code: {
        cpp: `class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        sort(nums.begin(), nums.end());
        vector<vector<int>> res;
        int n = nums.size();
        for (int i = 0; i < n - 2; i++) {
            if (i > 0 && nums[i] == nums[i - 1]) continue;
            int l = i + 1, r = n - 1;
            while (l < r) {
                int sum = nums[i] + nums[l] + nums[r];
                if (sum == 0) {
                    res.push_back({nums[i], nums[l], nums[r]});
                    while (l < r && nums[l] == nums[l + 1]) l++;
                    while (l < r && nums[r] == nums[r - 1]) r--;
                    l++; r--;
                } else if (sum < 0) l++;
                else r--;
            }
        }
        return res;
    }
};`,
        java: `class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> res = new ArrayList<>();
        for (int i = 0; i < nums.length - 2; i++) {
            if (i > 0 && nums[i] == nums[i - 1]) continue;
            int l = i + 1, r = nums.length - 1;
            while (l < r) {
                int sum = nums[i] + nums[l] + nums[r];
                if (sum == 0) {
                    res.add(Arrays.asList(nums[i], nums[l], nums[r]));
                    while (l < r && nums[l] == nums[l + 1]) l++;
                    while (l < r && nums[r] == nums[r - 1]) r--;
                    l++; r--;
                } else if (sum < 0) l++;
                else r--;
            }
        }
        return res;
    }
}`,
        python: `class Solution:
    def threeSum(self, nums: list[int]) -> list[list[int]]:
        nums.sort()
        res = []
        n = len(nums)
        for i in range(n - 2):
            if i > 0 and nums[i] == nums[i - 1]:
                continue
            l, r = i + 1, n - 1
            while l < r:
                total = nums[i] + nums[l] + nums[r]
                if total == 0:
                    res.append([nums[i], nums[l], nums[r]])
                    while l < r and nums[l] == nums[l + 1]:
                        l += 1
                    while l < r and nums[r] == nums[r - 1]:
                        r -= 1
                    l += 1
                    r -= 1
                elif total < 0:
                    l += 1
                else:
                    r -= 1
        return res`,
      },
    },
  },

  // ===================== SLIDING WINDOW =====================
  {
    title: 'Best Time to Buy and Sell Stock',
    slug: 'best-time-to-buy-and-sell-stock',
    topic: 'Sliding Window',
    pattern: 'Running Minimum Window',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/',
    problemStatement:
      'You are given an array `prices` where `prices[i]` is the price of a given stock on the `i`-th day. Maximize your profit by choosing a single day to buy one stock and a future day to sell it. Return the maximum profit (or 0 if no profit is possible).',
    constraints: ['1 <= prices.length <= 10^5', '0 <= prices[i] <= 10^4'],
    examples: [
      {
        input: 'prices = [7, 1, 5, 3, 6, 4]',
        output: '5',
        explanation: 'Buy on day 1 (price = 1) and sell on day 4 (price = 6), profit = 5.',
      },
      {
        input: 'prices = [7, 6, 4, 3, 1]',
        output: '0',
        explanation: 'Prices only decline, so no transaction yields positive profit.',
      },
    ],
    bruteForce: {
      approach: 'Try Every Buy/Sell Pair',
      explanation:
        'Test every buy day `i` and every future sell day `j > i` and keep track of the largest `prices[j] - prices[i]`.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int best = 0;
        for (int i = 0; i < prices.size(); i++) {
            for (int j = i + 1; j < prices.size(); j++) {
                best = max(best, prices[j] - prices[i]);
            }
        }
        return best;
    }
};`,
        java: `class Solution {
    public int maxProfit(int[] prices) {
        int best = 0;
        for (int i = 0; i < prices.length; i++) {
            for (int j = i + 1; j < prices.length; j++) {
                best = Math.max(best, prices[j] - prices[i]);
            }
        }
        return best;
    }
}`,
        python: `class Solution:
    def maxProfit(self, prices: list[int]) -> int:
        best = 0
        for i in range(len(prices)):
            for j in range(i + 1, len(prices)):
                best = max(best, prices[j] - prices[i])
        return best`,
      },
    },
    optimized: {
      approach: 'Track Minimum Price Seen So Far',
      explanation:
        'Slide a single buy-sell window forward. Keep `minPrice` as the lowest price seen before today; today’s best profit is `price - minPrice`. Update `bestProfit` on each step.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int minPrice = INT_MAX, best = 0;
        for (int p : prices) {
            minPrice = min(minPrice, p);
            best = max(best, p - minPrice);
        }
        return best;
    }
};`,
        java: `class Solution {
    public int maxProfit(int[] prices) {
        int minPrice = Integer.MAX_VALUE, best = 0;
        for (int p : prices) {
            minPrice = Math.min(minPrice, p);
            best = Math.max(best, p - minPrice);
        }
        return best;
    }
}`,
        python: `class Solution:
    def maxProfit(self, prices: list[int]) -> int:
        min_price = float('inf')
        best = 0
        for p in prices:
            min_price = min(min_price, p)
            best = max(best, p - min_price)
        return best`,
      },
    },
  },
  {
    title: 'Longest Substring Without Repeating Characters',
    slug: 'longest-substring-without-repeating-characters',
    topic: 'Sliding Window',
    pattern: 'Variable-Size Window + Map',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/',
    problemStatement:
      'Given a string `s`, find the length of the longest substring without repeating characters.',
    constraints: [
      '0 <= s.length <= 5 * 10^4',
      's consists of English letters, digits, symbols and spaces.',
    ],
    examples: [
      {
        input: 's = "abcabcbb"',
        output: '3',
        explanation: 'The longest substring without repeats is "abc" with length 3.',
      },
      {
        input: 's = "pwwkew"',
        output: '3',
        explanation: '"wke" is a substring of length 3 (note "pwke" is a subsequence).',
      },
    ],
    bruteForce: {
      approach: 'Check Every Substring for Uniqueness',
      explanation:
        'Start at every index `i` and expand `j` forward using a set until a duplicate character appears. Record the maximum length.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(min(n, alphabet))',
      code: {
        cpp: `class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        int best = 0;
        for (int i = 0; i < s.size(); i++) {
            unordered_set<char> seen;
            for (int j = i; j < s.size(); j++) {
                if (seen.count(s[j])) break;
                seen.insert(s[j]);
                best = max(best, j - i + 1);
            }
        }
        return best;
    }
};`,
        java: `class Solution {
    public int lengthOfLongestSubstring(String s) {
        int best = 0;
        for (int i = 0; i < s.length(); i++) {
            Set<Character> seen = new HashSet<>();
            for (int j = i; j < s.length(); j++) {
                if (!seen.add(s.charAt(j))) break;
                best = Math.max(best, j - i + 1);
            }
        }
        return best;
    }
}`,
        python: `class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        best = 0
        for i in range(len(s)):
            seen = set()
            for j in range(i, len(s)):
                if s[j] in seen:
                    break
                seen.add(s[j])
                best = max(best, j - i + 1)
        return best`,
      },
    },
    optimized: {
      approach: 'Sliding Window With Last-Seen Index',
      explanation:
        'Maintain a window `[l, r]` with no duplicates and a map of each character’s last seen index. When `s[r]` was already seen inside `[l, r]`, jump `l` straight to `lastSeen[s[r]] + 1`.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(min(n, alphabet))',
      code: {
        cpp: `class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        vector<int> last(256, -1);
        int l = 0, best = 0;
        for (int r = 0; r < s.size(); r++) {
            if (last[(unsigned char)s[r]] >= l) {
                l = last[(unsigned char)s[r]] + 1;
            }
            last[(unsigned char)s[r]] = r;
            best = max(best, r - l + 1);
        }
        return best;
    }
};`,
        java: `class Solution {
    public int lengthOfLongestSubstring(String s) {
        int[] last = new int[256];
        Arrays.fill(last, -1);
        int l = 0, best = 0;
        for (int r = 0; r < s.length(); r++) {
            char c = s.charAt(r);
            if (last[c] >= l) l = last[c] + 1;
            last[c] = r;
            best = Math.max(best, r - l + 1);
        }
        return best;
    }
}`,
        python: `class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        last = {}
        l = best = 0
        for r, ch in enumerate(s):
            if ch in last and last[ch] >= l:
                l = last[ch] + 1
            last[ch] = r
            best = max(best, r - l + 1)
        return best`,
      },
    },
  },
  {
    title: 'Minimum Size Subarray Sum',
    slug: 'minimum-size-subarray-sum',
    topic: 'Sliding Window',
    pattern: 'Shrinkable Sliding Window',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/minimum-size-subarray-sum/',
    problemStatement:
      'Given an array of positive integers `nums` and a positive integer `target`, return the minimal length of a contiguous subarray whose sum is greater than or equal to `target`. If there is no such subarray, return `0`.',
    constraints: ['1 <= target <= 10^9', '1 <= nums.length <= 10^5', '1 <= nums[i] <= 10^4'],
    examples: [
      {
        input: 'target = 7, nums = [2, 3, 1, 2, 4, 3]',
        output: '2',
        explanation: 'The subarray [4, 3] has the minimal length of 2.',
      },
      {
        input: 'target = 11, nums = [1, 1, 1, 1, 1]',
        output: '0',
        explanation: 'No subarray reaches sum >= 11.',
      },
    ],
    bruteForce: {
      approach: 'Try Every Subarray Starting Point',
      explanation:
        'For every index `i`, accumulate elements forward until the sum reaches `target`, updating the minimum length and breaking early.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    int minSubArrayLen(int target, vector<int>& nums) {
        int best = INT_MAX;
        for (int i = 0; i < nums.size(); i++) {
            int sum = 0;
            for (int j = i; j < nums.size(); j++) {
                sum += nums[j];
                if (sum >= target) {
                    best = min(best, j - i + 1);
                    break;
                }
            }
        }
        return best == INT_MAX ? 0 : best;
    }
};`,
        java: `class Solution {
    public int minSubArrayLen(int target, int[] nums) {
        int best = Integer.MAX_VALUE;
        for (int i = 0; i < nums.length; i++) {
            int sum = 0;
            for (int j = i; j < nums.length; j++) {
                sum += nums[j];
                if (sum >= target) {
                    best = Math.min(best, j - i + 1);
                    break;
                }
            }
        }
        return best == Integer.MAX_VALUE ? 0 : best;
    }
}`,
        python: `class Solution:
    def minSubArrayLen(self, target: int, nums: list[int]) -> int:
        best = float('inf')
        for i in range(len(nums)):
            total = 0
            for j in range(i, len(nums)):
                total += nums[j]
                if total >= target:
                    best = min(best, j - i + 1)
                    break
        return 0 if best == float('inf') else best`,
      },
    },
    optimized: {
      approach: 'Expand Right, Shrink Left',
      explanation:
        'Because all values are positive, expanding `r` strictly increases the sum and shrinking `l` strictly decreases it. Whenever `sum >= target`, record the window size and pop from `l` until `sum < target`.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    int minSubArrayLen(int target, vector<int>& nums) {
        int l = 0, sum = 0, best = INT_MAX;
        for (int r = 0; r < nums.size(); r++) {
            sum += nums[r];
            while (sum >= target) {
                best = min(best, r - l + 1);
                sum -= nums[l++];
            }
        }
        return best == INT_MAX ? 0 : best;
    }
};`,
        java: `class Solution {
    public int minSubArrayLen(int target, int[] nums) {
        int l = 0, sum = 0, best = Integer.MAX_VALUE;
        for (int r = 0; r < nums.length; r++) {
            sum += nums[r];
            while (sum >= target) {
                best = Math.min(best, r - l + 1);
                sum -= nums[l++];
            }
        }
        return best == Integer.MAX_VALUE ? 0 : best;
    }
}`,
        python: `class Solution:
    def minSubArrayLen(self, target: int, nums: list[int]) -> int:
        l = total = 0
        best = float('inf')
        for r, num in enumerate(nums):
            total += num
            while total >= target:
                best = min(best, r - l + 1)
                total -= nums[l]
                l += 1
        return 0 if best == float('inf') else best`,
      },
    },
  },

  // ===================== LINKED LIST =====================
  {
    title: 'Reverse Linked List',
    slug: 'reverse-linked-list',
    topic: 'Linked List',
    pattern: 'In-Place Pointer Reversal',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/reverse-linked-list/',
    problemStatement:
      'Given the `head` of a singly linked list, reverse the list and return the reversed list.',
    constraints: ['0 <= number of nodes <= 5000', '-5000 <= Node.val <= 5000'],
    examples: [
      {
        input: 'head = [1, 2, 3, 4, 5]',
        output: '[5, 4, 3, 2, 1]',
        explanation: 'Every link direction is flipped from tail back to head.',
      },
      {
        input: 'head = [1, 2]',
        output: '[2, 1]',
        explanation: '2 becomes head pointing to 1.',
      },
    ],
    bruteForce: {
      approach: 'Store Values in Stack / Array',
      explanation:
        'Push all node values into a stack/array during a first traversal, then overwrite the node values in reverse order during a second pass.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      code: {
        cpp: `class Solution {
public:
    ListNode* reverseList(ListNode* head) {
        vector<int> vals;
        for (ListNode* curr = head; curr; curr = curr->next) {
            vals.push_back(curr->val);
        }
        int i = vals.size() - 1;
        for (ListNode* curr = head; curr; curr = curr->next) {
            curr->val = vals[i--];
        }
        return head;
    }
};`,
        java: `class Solution {
    public ListNode reverseList(ListNode head) {
        List<Integer> vals = new ArrayList<>();
        for (ListNode curr = head; curr != null; curr = curr.next) {
            vals.add(curr.val);
        }
        int i = vals.size() - 1;
        for (ListNode curr = head; curr != null; curr = curr.next) {
            curr.val = vals.get(i--);
        }
        return head;
    }
}`,
        python: `class Solution:
    def reverseList(self, head):
        vals = []
        curr = head
        while curr:
            vals.append(curr.val)
            curr = curr.next
        curr = head
        while curr:
            curr.val = vals.pop()
            curr = curr.next
        return head`,
      },
    },
    optimized: {
      approach: 'Iterative Three-Pointer Reversal',
      explanation:
        'Maintain `prev`, `curr`, and temporarily save `next = curr->next`. Point `curr->next` to `prev`, then advance `prev = curr` and `curr = next`. Return `prev` as the new head.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    ListNode* reverseList(ListNode* head) {
        ListNode* prev = nullptr;
        ListNode* curr = head;
        while (curr) {
            ListNode* next = curr->next;
            curr->next = prev;
            prev = curr;
            curr = next;
        }
        return prev;
    }
};`,
        java: `class Solution {
    public ListNode reverseList(ListNode head) {
        ListNode prev = null, curr = head;
        while (curr != null) {
            ListNode next = curr.next;
            curr.next = prev;
            prev = curr;
            curr = next;
        }
        return prev;
    }
}`,
        python: `class Solution:
    def reverseList(self, head):
        prev, curr = None, head
        while curr:
            nxt = curr.next
            curr.next = prev
            prev = curr
            curr = nxt
        return prev`,
      },
    },
  },
  {
    title: 'Linked List Cycle',
    slug: 'linked-list-cycle',
    topic: 'Linked List',
    pattern: 'Fast & Slow Pointers (Floyd)',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/linked-list-cycle/',
    problemStatement:
      'Given `head`, the head of a linked list, determine if the linked list has a cycle in it. Return `true` if there is a cycle, otherwise return `false`.',
    constraints: ['0 <= number of nodes <= 10^4', '-10^5 <= Node.val <= 10^5'],
    examples: [
      {
        input: 'head = [3, 2, 0, -4], pos = 1',
        output: 'true',
        explanation: 'Tail connects back to node at index 1.',
      },
      {
        input: 'head = [1], pos = -1',
        output: 'false',
        explanation: 'There is no cycle in the linked list.',
      },
    ],
    bruteForce: {
      approach: 'Visited HashSet of Nodes',
      explanation:
        'Traverse the list storing each node pointer/reference in a HashSet. If a node is seen again, a cycle exists.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      code: {
        cpp: `class Solution {
public:
    bool hasCycle(ListNode* head) {
        unordered_set<ListNode*> visited;
        while (head) {
            if (visited.count(head)) return true;
            visited.insert(head);
            head = head->next;
        }
        return false;
    }
};`,
        java: `public class Solution {
    public boolean hasCycle(ListNode head) {
        Set<ListNode> visited = new HashSet<>();
        while (head != null) {
            if (!visited.add(head)) return true;
            head = head.next;
        }
        return false;
    }
}`,
        python: `class Solution:
    def hasCycle(self, head) -> bool:
        visited = set()
        while head:
            if head in visited:
                return True
            visited.add(head)
            head = head.next
        return False`,
      },
    },
    optimized: {
      approach: "Floyd's Tortoise and Hare",
      explanation:
        'Move `slow` by 1 step and `fast` by 2 steps. If a cycle exists, `fast` laps `slow` and they collide inside the cycle. If `fast` hits null, there is no cycle.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    bool hasCycle(ListNode* head) {
        ListNode* slow = head;
        ListNode* fast = head;
        while (fast && fast->next) {
            slow = slow->next;
            fast = fast->next->next;
            if (slow == fast) return true;
        }
        return false;
    }
};`,
        java: `public class Solution {
    public boolean hasCycle(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) return true;
        }
        return false;
    }
}`,
        python: `class Solution:
    def hasCycle(self, head) -> bool:
        slow = fast = head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
            if slow is fast:
                return True
        return False`,
      },
    },
  },
  {
    title: 'Remove Nth Node From End of List',
    slug: 'remove-nth-node-from-end-of-list',
    topic: 'Linked List',
    pattern: 'Fixed Gap Two Pointers',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/remove-nth-node-from-end-of-list/',
    problemStatement:
      'Given the `head` of a linked list, remove the `n`-th node from the end of the list and return its head.',
    constraints: ['1 <= sz <= 30', '0 <= Node.val <= 100', '1 <= n <= sz'],
    examples: [
      {
        input: 'head = [1, 2, 3, 4, 5], n = 2',
        output: '[1, 2, 3, 5]',
        explanation: 'The 2nd node from the end is 4, which is removed.',
      },
      {
        input: 'head = [1], n = 1',
        output: '[]',
        explanation: 'Removing the only node leaves an empty list.',
      },
    ],
    bruteForce: {
      approach: 'Two-Pass Length Calculation',
      explanation:
        'First count the total length `len`. Then walk `len - n` steps from a dummy node to reach the node just before the target and unlink it.',
      timeComplexity: 'O(n) (2 passes)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    ListNode* removeNthFromEnd(ListNode* head, int n) {
        int len = 0;
        for (ListNode* c = head; c; c = c->next) len++;
        ListNode dummy(0, head);
        ListNode* prev = &dummy;
        for (int i = 0; i < len - n; i++) prev = prev->next;
        prev->next = prev->next->next;
        return dummy.next;
    }
};`,
        java: `class Solution {
    public ListNode removeNthFromEnd(ListNode head, int n) {
        int len = 0;
        for (ListNode c = head; c != null; c = c.next) len++;
        ListNode dummy = new ListNode(0, head);
        ListNode prev = dummy;
        for (int i = 0; i < len - n; i++) prev = prev.next;
        prev.next = prev.next.next;
        return dummy.next;
    }
}`,
        python: `class Solution:
    def removeNthFromEnd(self, head, n: int):
        length = 0
        curr = head
        while curr:
            length += 1
            curr = curr.next
        dummy = ListNode(0, head)
        prev = dummy
        for _ in range(length - n):
            prev = prev.next
        prev.next = prev.next.next
        return dummy.next`,
      },
    },
    optimized: {
      approach: 'One-Pass Fast & Slow Gap Pointers',
      explanation:
        'Use a dummy node before `head`. Advance `fast` by `n` steps. Then move both `slow` and `fast` together until `fast->next` is null. Now `slow` sits right before the node to delete.',
      timeComplexity: 'O(n) (1 pass)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    ListNode* removeNthFromEnd(ListNode* head, int n) {
        ListNode dummy(0, head);
        ListNode* fast = &dummy;
        ListNode* slow = &dummy;
        for (int i = 0; i < n; i++) fast = fast->next;
        while (fast->next) {
            fast = fast->next;
            slow = slow->next;
        }
        slow->next = slow->next->next;
        return dummy.next;
    }
};`,
        java: `class Solution {
    public ListNode removeNthFromEnd(ListNode head, int n) {
        ListNode dummy = new ListNode(0, head);
        ListNode fast = dummy, slow = dummy;
        for (int i = 0; i < n; i++) fast = fast.next;
        while (fast.next != null) {
            fast = fast.next;
            slow = slow.next;
        }
        slow.next = slow.next.next;
        return dummy.next;
    }
}`,
        python: `class Solution:
    def removeNthFromEnd(self, head, n: int):
        dummy = ListNode(0, head)
        fast = slow = dummy
        for _ in range(n):
            fast = fast.next
        while fast.next:
            fast = fast.next
            slow = slow.next
        slow.next = slow.next.next
        return dummy.next`,
      },
    },
  },

  // ===================== STACK =====================
  {
    title: 'Valid Parentheses',
    slug: 'valid-parentheses',
    topic: 'Stack',
    pattern: 'Bracket Matching Stack',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/valid-parentheses/',
    problemStatement:
      'Given a string `s` containing just the characters `(`, `)`, `{`, `}`, `[` and `]`, determine if the input string is valid. Brackets must close in the correct order and match the same type.',
    constraints: ['1 <= s.length <= 10^4', 's consists of parentheses only.'],
    examples: [
      {
        input: 's = "()[]{}"',
        output: 'true',
        explanation: 'Every opening bracket is closed properly.',
      },
      {
        input: 's = "(]"',
        output: 'false',
        explanation: 'Mismatched bracket types.',
      },
    ],
    bruteForce: {
      approach: 'Repeatedly Erase Valid Pairs',
      explanation:
        'Keep searching for and removing substrings `"()"`, `"{}"`, `"[]"` until no more removals are possible. Valid if the final string is empty.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(n)',
      code: {
        cpp: `class Solution {
public:
    bool isValid(string s) {
        bool changed = true;
        while (changed) {
            changed = false;
            for (string p : {"()", "{}", "[]"}) {
                size_t pos = s.find(p);
                if (pos != string::npos) {
                    s.erase(pos, 2);
                    changed = true;
                }
            }
        }
        return s.empty();
    }
};`,
        java: `class Solution {
    public boolean isValid(String s) {
        int prev;
        do {
            prev = s.length();
            s = s.replace("()", "").replace("{}", "").replace("[]", "");
        } while (s.length() != prev);
        return s.isEmpty();
    }
}`,
        python: `class Solution:
    def isValid(self, s: str) -> bool:
        prev = None
        while prev != s:
            prev = s
            s = s.replace("()", "").replace("{}", "").replace("[]", "")
        return s == ""`,
      },
    },
    optimized: {
      approach: 'Stack LIFO Matching',
      explanation:
        'Push opening brackets onto a stack. When a closing bracket appears, verify the stack is non-empty and its top matches. Valid iff the stack is empty at the end.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      code: {
        cpp: `class Solution {
public:
    bool isValid(string s) {
        stack<char> st;
        for (char c : s) {
            if (c == '(' || c == '{' || c == '[') {
                st.push(c);
            } else {
                if (st.empty()) return false;
                char top = st.top(); st.pop();
                if ((c == ')' && top != '(') ||
                    (c == '}' && top != '{') ||
                    (c == ']' && top != '[')) return false;
            }
        }
        return st.empty();
    }
};`,
        java: `class Solution {
    public boolean isValid(String s) {
        Deque<Character> st = new ArrayDeque<>();
        for (char c : s.toCharArray()) {
            if (c == '(' || c == '{' || c == '[') {
                st.push(c);
            } else {
                if (st.isEmpty()) return false;
                char top = st.pop();
                if ((c == ')' && top != '(') ||
                    (c == '}' && top != '{') ||
                    (c == ']' && top != '[')) return false;
            }
        }
        return st.isEmpty();
    }
}`,
        python: `class Solution:
    def isValid(self, s: str) -> bool:
        match = {')': '(', '}': '{', ']': '['}
        st = []
        for ch in s:
            if ch in match:
                if not st or st.pop() != match[ch]:
                    return False
            else:
                st.append(ch)
        return not st`,
      },
    },
  },
  {
    title: 'Min Stack',
    slug: 'min-stack',
    topic: 'Stack',
    pattern: 'Auxiliary State Stack',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/min-stack/',
    problemStatement:
      'Design a stack that supports `push`, `pop`, `top`, and retrieving the minimum element `getMin` in constant `O(1)` time.',
    constraints: ['-2^31 <= val <= 2^31 - 1', 'At most 3 * 10^4 calls will be made.'],
    examples: [
      {
        input: 'push(-2), push(0), push(-3), getMin(), pop(), top(), getMin()',
        output: '[-3, 0, -2]',
        explanation: 'After popping -3, the minimum reverts to -2.',
      },
    ],
    bruteForce: {
      approach: 'Scan Stack on Every getMin()',
      explanation:
        'Use a single list/stack for push/pop/top, and iterate over all remaining elements whenever `getMin()` is called.',
      timeComplexity: 'O(n) for getMin',
      spaceComplexity: 'O(n)',
      code: {
        cpp: `class MinStack {
    vector<int> st;
public:
    void push(int val) { st.push_back(val); }
    void pop() { st.pop_back(); }
    int top() { return st.back(); }
    int getMin() { return *min_element(st.begin(), st.end()); }
};`,
        java: `class MinStack {
    private List<Integer> st = new ArrayList<>();
    public void push(int val) { st.add(val); }
    public void pop() { st.remove(st.size() - 1); }
    public int top() { return st.get(st.size() - 1); }
    public int getMin() { return Collections.min(st); }
}`,
        python: `class MinStack:
    def __init__(self):
        self.st = []
    def push(self, val: int) -> None:
        self.st.append(val)
    def pop(self) -> None:
        self.st.pop()
    def top(self) -> int:
        return self.st[-1]
    def getMin(self) -> int:
        return min(self.st)`,
      },
    },
    optimized: {
      approach: 'Store Running Minimum Per Frame',
      explanation:
        'Push `(value, minSoFar)` pairs onto the stack. Every stack frame remembers the minimum value of the stack at that depth, so all four operations execute in strictly O(1).',
      timeComplexity: 'O(1) per operation',
      spaceComplexity: 'O(n)',
      code: {
        cpp: `class MinStack {
    stack<pair<int, int>> st;
public:
    void push(int val) {
        int mn = st.empty() ? val : min(val, st.top().second);
        st.push({val, mn});
    }
    void pop() { st.pop(); }
    int top() { return st.top().first; }
    int getMin() { return st.top().second; }
};`,
        java: `class MinStack {
    private Deque<int[]> st = new ArrayDeque<>();
    public void push(int val) {
        int mn = st.isEmpty() ? val : Math.min(val, st.peek()[1]);
        st.push(new int[]{val, mn});
    }
    public void pop() { st.pop(); }
    public int top() { return st.peek()[0]; }
    public int getMin() { return st.peek()[1]; }
}`,
        python: `class MinStack:
    def __init__(self):
        self.st = []
    def push(self, val: int) -> None:
        mn = val if not self.st else min(val, self.st[-1][1])
        self.st.append((val, mn))
    def pop(self) -> None:
        self.st.pop()
    def top(self) -> int:
        return self.st[-1][0]
    def getMin(self) -> int:
        return self.st[-1][1]`,
      },
    },
  },
  {
    title: 'Next Greater Element',
    slug: 'next-greater-element',
    topic: 'Stack',
    pattern: 'Monotonic Stack',
    difficulty: 'Medium',
    source: 'GeeksforGeeks',
    sourceUrl: 'https://www.geeksforgeeks.org/problems/next-larger-element-1587115620/1',
    problemStatement:
      'Given an array `arr` of integers, find the next greater element for each element in the array. The next greater element is the first element strictly greater than it on its right side. If none exists, output `-1`.',
    constraints: ['1 <= arr.length <= 10^5', '0 <= arr[i] <= 10^9'],
    examples: [
      {
        input: 'arr = [1, 3, 2, 4]',
        output: '[3, 4, 4, -1]',
        explanation: 'Right of 1 -> 3, right of 3 -> 4, right of 2 -> 4, right of 4 -> -1.',
      },
      {
        input: 'arr = [6, 8, 0, 1, 3]',
        output: '[8, -1, 1, 3, -1]',
        explanation: 'For 8 and 3, no greater element exists to their right.',
      },
    ],
    bruteForce: {
      approach: 'Linear Right Scan per Element',
      explanation:
        'For each index `i`, scan `j` from `i + 1` to `n - 1` and record the first element greater than `arr[i]`.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(1) extra',
      code: {
        cpp: `class Solution {
public:
    vector<int> nextLargerElement(vector<int>& arr) {
        int n = arr.size();
        vector<int> res(n, -1);
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (arr[j] > arr[i]) {
                    res[i] = arr[j];
                    break;
                }
            }
        }
        return res;
    }
};`,
        java: `class Solution {
    public int[] nextLargerElement(int[] arr) {
        int n = arr.length;
        int[] res = new int[n];
        Arrays.fill(res, -1);
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (arr[j] > arr[i]) {
                    res[i] = arr[j];
                    break;
                }
            }
        }
        return res;
    }
}`,
        python: `class Solution:
    def nextLargerElement(self, arr: list[int]) -> list[int]:
        n = len(arr)
        res = [-1] * n
        for i in range(n):
            for j in range(i + 1, n):
                if arr[j] > arr[i]:
                    res[i] = arr[j]
                    break
        return res`,
      },
    },
    optimized: {
      approach: 'Monotonic Decreasing Stack (Right-to-Left)',
      explanation:
        'Traverse from right to left keeping a stack of candidates in decreasing order. Pop everything `<= arr[i]`. The top of the stack (if any) is the next greater element. Then push `arr[i]`.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      code: {
        cpp: `class Solution {
public:
    vector<int> nextLargerElement(vector<int>& arr) {
        int n = arr.size();
        vector<int> res(n, -1);
        stack<int> st;
        for (int i = n - 1; i >= 0; i--) {
            while (!st.empty() && st.top() <= arr[i]) st.pop();
            if (!st.empty()) res[i] = st.top();
            st.push(arr[i]);
        }
        return res;
    }
};`,
        java: `class Solution {
    public int[] nextLargerElement(int[] arr) {
        int n = arr.length;
        int[] res = new int[n];
        Arrays.fill(res, -1);
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = n - 1; i >= 0; i--) {
            while (!st.isEmpty() && st.peek() <= arr[i]) st.pop();
            if (!st.isEmpty()) res[i] = st.peek();
            st.push(arr[i]);
        }
        return res;
    }
}`,
        python: `class Solution:
    def nextLargerElement(self, arr: list[int]) -> list[int]:
        n = len(arr)
        res = [-1] * n
        st = []
        for i in range(n - 1, -1, -1):
            while st and st[-1] <= arr[i]:
                st.pop()
            if st:
                res[i] = st[-1]
            st.append(arr[i])
        return res`,
      },
    },
  },
];
