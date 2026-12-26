import { SeedQuestion } from './types';

// Topics: Queue, Binary Search, Sorting, Recursion (12 questions)
export const queueSearchSortQuestions: SeedQuestion[] = [
  // ===================== QUEUE =====================
  {
    title: 'Implement Queue using Stacks',
    slug: 'implement-queue-using-stacks',
    topic: 'Queue',
    pattern: 'Two-Stack Amortized Queue',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/implement-queue-using-stacks/',
    problemStatement:
      'Implement a first-in, first-out (FIFO) queue using only two stacks. Support `push(x)`, `pop()`, `peek()`, and `empty()`.',
    constraints: ['1 <= x <= 9', 'At most 100 calls to push, pop, peek, and empty.'],
    examples: [
      {
        input: 'push(1), push(2), peek(), pop(), empty()',
        output: '[1, 1, false]',
        explanation: '1 was pushed first so it is returned first.',
      },
    ],
    bruteForce: {
      approach: 'Costly Push (Transfer Every Time)',
      explanation:
        'On every `push`, move all items from `s1` to `s2`, push the new element into `s1`, then move everything back so front is always on top of `s1`.',
      timeComplexity: 'O(n) push, O(1) pop/peek',
      spaceComplexity: 'O(n)',
      code: {
        cpp: `class MyQueue {
    stack<int> s1, s2;
public:
    void push(int x) {
        while (!s1.empty()) { s2.push(s1.top()); s1.pop(); }
        s1.push(x);
        while (!s2.empty()) { s1.push(s2.top()); s2.pop(); }
    }
    int pop() { int v = s1.top(); s1.pop(); return v; }
    int peek() { return s1.top(); }
    bool empty() { return s1.empty(); }
};`,
        java: `class MyQueue {
    Deque<Integer> s1 = new ArrayDeque<>(), s2 = new ArrayDeque<>();
    public void push(int x) {
        while (!s1.isEmpty()) s2.push(s1.pop());
        s1.push(x);
        while (!s2.isEmpty()) s1.push(s2.pop());
    }
    public int pop() { return s1.pop(); }
    public int peek() { return s1.peek(); }
    public boolean empty() { return s1.isEmpty(); }
}`,
        python: `class MyQueue:
    def __init__(self):
        self.s1, self.s2 = [], []
    def push(self, x: int) -> None:
        while self.s1:
            self.s2.append(self.s1.pop())
        self.s1.append(x)
        while self.s2:
            self.s1.append(self.s2.pop())
    def pop(self) -> int:
        return self.s1.pop()
    def peek(self) -> int:
        return self.s1[-1]
    def empty(self) -> bool:
        return not self.s1`,
      },
    },
    optimized: {
      approach: 'Lazy Transfer (Amortized O(1))',
      explanation:
        'Keep `inStack` for pushes and `outStack` for pops/peeks. Only pour `inStack` into `outStack` when `outStack` is empty. Each element is moved at most once.',
      timeComplexity: 'O(1) amortized per operation',
      spaceComplexity: 'O(n)',
      code: {
        cpp: `class MyQueue {
    stack<int> inSt, outSt;
    void shift() {
        if (outSt.empty()) {
            while (!inSt.empty()) { outSt.push(inSt.top()); inSt.pop(); }
        }
    }
public:
    void push(int x) { inSt.push(x); }
    int pop() { shift(); int v = outSt.top(); outSt.pop(); return v; }
    int peek() { shift(); return outSt.top(); }
    bool empty() { return inSt.empty() && outSt.empty(); }
};`,
        java: `class MyQueue {
    Deque<Integer> inSt = new ArrayDeque<>(), outSt = new ArrayDeque<>();
    private void shift() {
        if (outSt.isEmpty()) {
            while (!inSt.isEmpty()) outSt.push(inSt.pop());
        }
    }
    public void push(int x) { inSt.push(x); }
    public int pop() { shift(); return outSt.pop(); }
    public int peek() { shift(); return outSt.peek(); }
    public boolean empty() { return inSt.isEmpty() && outSt.isEmpty(); }
}`,
        python: `class MyQueue:
    def __init__(self):
        self.in_st, self.out_st = [], []
    def _shift(self):
        if not self.out_st:
            while self.in_st:
                self.out_st.append(self.in_st.pop())
    def push(self, x: int) -> None:
        self.in_st.append(x)
    def pop(self) -> int:
        self._shift()
        return self.out_st.pop()
    def peek(self) -> int:
        self._shift()
        return self.out_st[-1]
    def empty(self) -> bool:
        return not self.in_st and not self.out_st`,
      },
    },
  },
  {
    title: 'First Negative Integer in Every Window of Size K',
    slug: 'first-negative-integer-in-every-window-of-size-k',
    topic: 'Queue',
    pattern: 'Deque Sliding Window',
    difficulty: 'Medium',
    source: 'GeeksforGeeks',
    sourceUrl: 'https://www.geeksforgeeks.org/problems/first-negative-integer-in-every-window-of-size-k3345/1',
    problemStatement:
      'Given an array `arr` of integers and an integer `k`, find the first negative integer in each contiguous subarray (window) of size `k`. If a window has no negative integer, output `0` for that window.',
    constraints: ['1 <= arr.length <= 10^5', '1 <= k <= arr.length', '-10^5 <= arr[i] <= 10^5'],
    examples: [
      {
        input: 'arr = [-8, 2, 3, -6, 10], k = 2',
        output: '[-8, 0, -6, -6]',
        explanation: 'Windows: [-8,2]->-8, [2,3]->0, [3,-6]->-6, [-6,10]->-6.',
      },
      {
        input: 'arr = [12, -1, -7, 8, -15, 30, 16, 28], k = 3',
        output: '[-1, -1, -7, -15, -15, 0]',
        explanation: 'Each output is the earliest negative value inside that window.',
      },
    ],
    bruteForce: {
      approach: 'Scan Each Window',
      explanation:
        'For every window starting index `i` from `0` to `n - k`, loop over the `k` items and pick the first negative value (or 0 if none).',
      timeComplexity: 'O(n * k)',
      spaceComplexity: 'O(1) extra',
      code: {
        cpp: `class Solution {
public:
    vector<int> firstNegInt(vector<int>& arr, int k) {
        vector<int> res;
        int n = arr.size();
        for (int i = 0; i <= n - k; i++) {
            int found = 0;
            for (int j = i; j < i + k; j++) {
                if (arr[j] < 0) { found = arr[j]; break; }
            }
            res.push_back(found);
        }
        return res;
    }
};`,
        java: `class Solution {
    public List<Integer> firstNegInt(int[] arr, int k) {
        List<Integer> res = new ArrayList<>();
        for (int i = 0; i <= arr.length - k; i++) {
            int found = 0;
            for (int j = i; j < i + k; j++) {
                if (arr[j] < 0) { found = arr[j]; break; }
            }
            res.add(found);
        }
        return res;
    }
}`,
        python: `class Solution:
    def firstNegInt(self, arr: list[int], k: int) -> list[int]:
        res = []
        for i in range(len(arr) - k + 1):
            found = 0
            for j in range(i, i + k):
                if arr[j] < 0:
                    found = arr[j]
                    break
            res.append(found)
        return res`,
      },
    },
    optimized: {
      approach: 'Queue of Negative Element Indices',
      explanation:
        'Maintain a queue storing indices of negative numbers in the current window. Pop expired indices (`<= i - k`) from the front; the front element is always the first negative number in O(1).',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(k)',
      code: {
        cpp: `class Solution {
public:
    vector<int> firstNegInt(vector<int>& arr, int k) {
        queue<int> q;
        vector<int> res;
        for (int i = 0; i < arr.size(); i++) {
            if (arr[i] < 0) q.push(i);
            if (!q.empty() && q.front() <= i - k) q.pop();
            if (i >= k - 1) res.push_back(q.empty() ? 0 : arr[q.front()]);
        }
        return res;
    }
};`,
        java: `class Solution {
    public List<Integer> firstNegInt(int[] arr, int k) {
        Queue<Integer> q = new ArrayDeque<>();
        List<Integer> res = new ArrayList<>();
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] < 0) q.offer(i);
            if (!q.isEmpty() && q.peek() <= i - k) q.poll();
            if (i >= k - 1) res.add(q.isEmpty() ? 0 : arr[q.peek()]);
        }
        return res;
    }
}`,
        python: `from collections import deque

class Solution:
    def firstNegInt(self, arr: list[int], k: int) -> list[int]:
        q = deque()
        res = []
        for i, val in enumerate(arr):
            if val < 0:
                q.append(i)
            if q and q[0] <= i - k:
                q.popleft()
            if i >= k - 1:
                res.append(arr[q[0]] if q else 0)
        return res`,
      },
    },
  },
  {
    title: 'Rotting Oranges',
    slug: 'rotting-oranges',
    topic: 'Queue',
    pattern: 'Multi-Source BFS',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/rotting-oranges/',
    problemStatement:
      'In an `m x n` grid, `0` is empty, `1` is a fresh orange, and `2` is a rotten orange. Every minute, any fresh orange adjacent (4-directionally) to a rotten orange becomes rotten. Return the minimum minutes until no fresh orange remains, or `-1` if impossible.',
    constraints: ['1 <= m, n <= 10', 'grid[i][j] is 0, 1, or 2.'],
    examples: [
      {
        input: 'grid = [[2,1,1],[1,1,0],[0,1,1]]',
        output: '4',
        explanation: 'Rot spreads wave by wave in 4 minutes.',
      },
      {
        input: 'grid = [[2,1,1],[0,1,1],[1,0,1]]',
        output: '-1',
        explanation: 'Bottom-left fresh orange is isolated and never rots.',
      },
    ],
    bruteForce: {
      approach: 'Simulate Minute by Minute',
      explanation:
        'Each minute scan the entire grid, collect all fresh cells touching a rotten cell, mark them rotten, and repeat until no new cells rot.',
      timeComplexity: 'O((m * n)^2)',
      spaceComplexity: 'O(m * n)',
      code: {
        cpp: `class Solution {
public:
    int orangesRotting(vector<vector<int>>& grid) {
        int m = grid.size(), n = grid[0].size(), minutes = 0;
        int dirs[4][2] = {{1,0},{-1,0},{0,1},{0,-1}};
        while (true) {
            vector<pair<int,int>> nextRot;
            for (int r = 0; r < m; r++) {
                for (int c = 0; c < n; c++) {
                    if (grid[r][c] != 2) continue;
                    for (auto& d : dirs) {
                        int nr = r + d[0], nc = c + d[1];
                        if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] == 1) {
                            grid[nr][nc] = 3;
                            nextRot.push_back({nr, nc});
                        }
                    }
                }
            }
            if (nextRot.empty()) break;
            for (auto& [r, c] : nextRot) grid[r][c] = 2;
            minutes++;
        }
        for (auto& row : grid) for (int x : row) if (x == 1) return -1;
        return minutes;
    }
};`,
        java: `class Solution {
    public int orangesRotting(int[][] grid) {
        int m = grid.length, n = grid[0].length, minutes = 0;
        int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
        while (true) {
            List<int[]> nextRot = new ArrayList<>();
            for (int r = 0; r < m; r++) {
                for (int c = 0; c < n; c++) {
                    if (grid[r][c] != 2) continue;
                    for (int[] d : dirs) {
                        int nr = r + d[0], nc = c + d[1];
                        if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] == 1) {
                            grid[nr][nc] = 3;
                            nextRot.add(new int[]{nr, nc});
                        }
                    }
                }
            }
            if (nextRot.isEmpty()) break;
            for (int[] p : nextRot) grid[p[0]][p[1]] = 2;
            minutes++;
        }
        for (int[] row : grid) for (int x : row) if (x == 1) return -1;
        return minutes;
    }
}`,
        python: `class Solution:
    def orangesRotting(self, grid: list[list[int]]) -> int:
        m, n, minutes = len(grid), len(grid[0]), 0
        while True:
            to_rot = []
            for r in range(m):
                for c in range(n):
                    if grid[r][c] == 2:
                        for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
                            nr, nc = r + dr, c + dc
                            if 0 <= nr < m and 0 <= nc < n and grid[nr][nc] == 1:
                                grid[nr][nc] = 3
                                to_rot.append((nr, nc))
            if not to_rot:
                break
            for r, c in to_rot:
                grid[r][c] = 2
            minutes += 1
        return -1 if any(1 in row for row in grid) else minutes`,
      },
    },
    optimized: {
      approach: 'Multi-Source Queue BFS',
      explanation:
        'Enqueue all initially rotten oranges and count fresh ones. Process BFS level by level (each level = 1 minute). Stop when queue is empty or no fresh oranges remain.',
      timeComplexity: 'O(m * n)',
      spaceComplexity: 'O(m * n)',
      code: {
        cpp: `class Solution {
public:
    int orangesRotting(vector<vector<int>>& grid) {
        int m = grid.size(), n = grid[0].size(), fresh = 0, minutes = 0;
        queue<pair<int, int>> q;
        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                if (grid[r][c] == 2) q.push({r, c});
                else if (grid[r][c] == 1) fresh++;
            }
        }
        int dirs[4][2] = {{1,0},{-1,0},{0,1},{0,-1}};
        while (!q.empty() && fresh > 0) {
            int sz = q.size();
            minutes++;
            while (sz--) {
                auto [r, c] = q.front(); q.pop();
                for (auto& d : dirs) {
                    int nr = r + d[0], nc = c + d[1];
                    if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] == 1) {
                        grid[nr][nc] = 2;
                        fresh--;
                        q.push({nr, nc});
                    }
                }
            }
        }
        return fresh == 0 ? minutes : -1;
    }
};`,
        java: `class Solution {
    public int orangesRotting(int[][] grid) {
        int m = grid.length, n = grid[0].length, fresh = 0, minutes = 0;
        Queue<int[]> q = new ArrayDeque<>();
        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                if (grid[r][c] == 2) q.offer(new int[]{r, c});
                else if (grid[r][c] == 1) fresh++;
            }
        }
        int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
        while (!q.isEmpty() && fresh > 0) {
            int sz = q.size();
            minutes++;
            while (sz-- > 0) {
                int[] cur = q.poll();
                for (int[] d : dirs) {
                    int nr = cur[0] + d[0], nc = cur[1] + d[1];
                    if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] == 1) {
                        grid[nr][nc] = 2;
                        fresh--;
                        q.offer(new int[]{nr, nc});
                    }
                }
            }
        }
        return fresh == 0 ? minutes : -1;
    }
}`,
        python: `from collections import deque

class Solution:
    def orangesRotting(self, grid: list[list[int]]) -> int:
        m, n = len(grid), len(grid[0])
        q = deque()
        fresh = minutes = 0
        for r in range(m):
            for c in range(n):
                if grid[r][c] == 2:
                    q.append((r, c))
                elif grid[r][c] == 1:
                    fresh += 1
        while q and fresh > 0:
            minutes += 1
            for _ in range(len(q)):
                r, c = q.popleft()
                for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
                    nr, nc = r + dr, c + dc
                    if 0 <= nr < m and 0 <= nc < n and grid[nr][nc] == 1:
                        grid[nr][nc] = 2
                        fresh -= 1
                        q.append((nr, nc))
        return minutes if fresh == 0 else -1`,
      },
    },
  },

  // ===================== BINARY SEARCH =====================
  {
    title: 'Binary Search',
    slug: 'binary-search',
    topic: 'Binary Search',
    pattern: 'Classic Halving',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/binary-search/',
    problemStatement:
      'Given an array of integers `nums` sorted in ascending order and an integer `target`, write a function to search `target` in `nums`. If it exists, return its index; otherwise return `-1`.',
    constraints: ['1 <= nums.length <= 10^4', 'All integers in nums are unique and sorted ascending.'],
    examples: [
      {
        input: 'nums = [-1, 0, 3, 5, 9, 12], target = 9',
        output: '4',
        explanation: '9 exists in nums at index 4.',
      },
      {
        input: 'nums = [-1, 0, 3, 5, 9, 12], target = 2',
        output: '-1',
        explanation: '2 is not present in nums.',
      },
    ],
    bruteForce: {
      approach: 'Linear Scan',
      explanation: 'Check every element from index `0` to `n - 1` until `nums[i] == target`.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    int search(vector<int>& nums, int target) {
        for (int i = 0; i < nums.size(); i++) {
            if (nums[i] == target) return i;
        }
        return -1;
    }
};`,
        java: `class Solution {
    public int search(int[] nums, int target) {
        for (int i = 0; i < nums.length; i++) {
            if (nums[i] == target) return i;
        }
        return -1;
    }
}`,
        python: `class Solution:
    def search(self, nums: list[int], target: int) -> int:
        for i, x in enumerate(nums):
            if x == target:
                return i
        return -1`,
      },
    },
    optimized: {
      approach: 'Iterative Binary Search',
      explanation:
        'Keep bounds `[l, r]`. Inspect `mid = l + (r - l) / 2` to avoid overflow. Discard the left half if `nums[mid] < target`, or the right half if `nums[mid] > target`.',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    int search(vector<int>& nums, int target) {
        int l = 0, r = (int)nums.size() - 1;
        while (l <= r) {
            int mid = l + (r - l) / 2;
            if (nums[mid] == target) return mid;
            if (nums[mid] < target) l = mid + 1;
            else r = mid - 1;
        }
        return -1;
    }
};`,
        java: `class Solution {
    public int search(int[] nums, int target) {
        int l = 0, r = nums.length - 1;
        while (l <= r) {
            int mid = l + (r - l) / 2;
            if (nums[mid] == target) return mid;
            if (nums[mid] < target) l = mid + 1;
            else r = mid - 1;
        }
        return -1;
    }
}`,
        python: `class Solution:
    def search(self, nums: list[int], target: int) -> int:
        l, r = 0, len(nums) - 1
        while l <= r:
            mid = (l + r) // 2
            if nums[mid] == target:
                return mid
            elif nums[mid] < target:
                l = mid + 1
            else:
                r = mid - 1
        return -1`,
      },
    },
  },
  {
    title: 'Search in Rotated Sorted Array',
    slug: 'search-in-rotated-sorted-array',
    topic: 'Binary Search',
    pattern: 'Identify Sorted Half',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/search-in-rotated-sorted-array/',
    problemStatement:
      'There is an integer array `nums` sorted in ascending order with distinct values, possibly rotated at an unknown pivot. Given `target`, return its index if found, otherwise `-1`. Must run in O(log n).',
    constraints: ['1 <= nums.length <= 5000', 'All values of nums are unique.'],
    examples: [
      {
        input: 'nums = [4, 5, 6, 7, 0, 1, 2], target = 0',
        output: '4',
        explanation: 'Target 0 is located at index 4.',
      },
      {
        input: 'nums = [4, 5, 6, 7, 0, 1, 2], target = 3',
        output: '-1',
        explanation: '3 is not in the array.',
      },
    ],
    bruteForce: {
      approach: 'Linear Search',
      explanation: 'Scan through the array ignoring rotation and return the index matching `target`.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    int search(vector<int>& nums, int target) {
        for (int i = 0; i < nums.size(); i++) {
            if (nums[i] == target) return i;
        }
        return -1;
    }
};`,
        java: `class Solution {
    public int search(int[] nums, int target) {
        for (int i = 0; i < nums.length; i++) {
            if (nums[i] == target) return i;
        }
        return -1;
    }
}`,
        python: `class Solution:
    def search(self, nums: list[int], target: int) -> int:
        for i, val in enumerate(nums):
            if val == target:
                return i
        return -1`,
      },
    },
    optimized: {
      approach: 'Modified Binary Search (Sorted Half Check)',
      explanation:
        'At least one side (`[l..mid]` or `[mid..r]`) is always sorted. Check which half is sorted and whether `target` falls inside that range; discard the other half each iteration.',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    int search(vector<int>& nums, int target) {
        int l = 0, r = (int)nums.size() - 1;
        while (l <= r) {
            int mid = l + (r - l) / 2;
            if (nums[mid] == target) return mid;
            if (nums[l] <= nums[mid]) {
                if (nums[l] <= target && target < nums[mid]) r = mid - 1;
                else l = mid + 1;
            } else {
                if (nums[mid] < target && target <= nums[r]) l = mid + 1;
                else r = mid - 1;
            }
        }
        return -1;
    }
};`,
        java: `class Solution {
    public int search(int[] nums, int target) {
        int l = 0, r = nums.length - 1;
        while (l <= r) {
            int mid = l + (r - l) / 2;
            if (nums[mid] == target) return mid;
            if (nums[l] <= nums[mid]) {
                if (nums[l] <= target && target < nums[mid]) r = mid - 1;
                else l = mid + 1;
            } else {
                if (nums[mid] < target && target <= nums[r]) l = mid + 1;
                else r = mid - 1;
            }
        }
        return -1;
    }
}`,
        python: `class Solution:
    def search(self, nums: list[int], target: int) -> int:
        l, r = 0, len(nums) - 1
        while l <= r:
            mid = (l + r) // 2
            if nums[mid] == target:
                return mid
            if nums[l] <= nums[mid]:
                if nums[l] <= target < nums[mid]:
                    r = mid - 1
                else:
                    l = mid + 1
            else:
                if nums[mid] < target <= nums[r]:
                    l = mid + 1
                else:
                    r = mid - 1
        return -1`,
      },
    },
  },
  {
    title: 'Find First and Last Position of Element in Sorted Array',
    slug: 'find-first-and-last-position-of-element',
    topic: 'Binary Search',
    pattern: 'Lower & Upper Bound Search',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/',
    problemStatement:
      'Given a sorted array of integers `nums` and a `target`, find the starting and ending position of `target`. If not found, return `[-1, -1]`. Run in O(log n) time.',
    constraints: ['0 <= nums.length <= 10^5', 'nums is sorted in non-decreasing order.'],
    examples: [
      {
        input: 'nums = [5, 7, 7, 8, 8, 10], target = 8',
        output: '[3, 4]',
        explanation: '8 starts at index 3 and ends at index 4.',
      },
      {
        input: 'nums = [5, 7, 7, 8, 8, 10], target = 6',
        output: '[-1, -1]',
        explanation: '6 is absent from the array.',
      },
    ],
    bruteForce: {
      approach: 'Linear Scan for First & Last',
      explanation: 'Traverse once recording the first index where `nums[i] == target` and continuously updating the last index.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    vector<int> searchRange(vector<int>& nums, int target) {
        int first = -1, last = -1;
        for (int i = 0; i < nums.size(); i++) {
            if (nums[i] == target) {
                if (first == -1) first = i;
                last = i;
            }
        }
        return {first, last};
    }
};`,
        java: `class Solution {
    public int[] searchRange(int[] nums, int target) {
        int first = -1, last = -1;
        for (int i = 0; i < nums.length; i++) {
            if (nums[i] == target) {
                if (first == -1) first = i;
                last = i;
            }
        }
        return new int[]{first, last};
    }
}`,
        python: `class Solution:
    def searchRange(self, nums: list[int], target: int) -> list[int]:
        first = last = -1
        for i, val in enumerate(nums):
            if val == target:
                if first == -1:
                    first = i
                last = i
        return [first, last]`,
      },
    },
    optimized: {
      approach: 'Two Biased Binary Searches',
      explanation:
        'Run binary search twice: first time keep moving `r = mid - 1` when `nums[mid] == target` to find the leftmost index; second time keep moving `l = mid + 1` to find the rightmost index.',
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
    int findBound(vector<int>& nums, int target, bool isFirst) {
        int l = 0, r = (int)nums.size() - 1, ans = -1;
        while (l <= r) {
            int mid = l + (r - l) / 2;
            if (nums[mid] == target) {
                ans = mid;
                if (isFirst) r = mid - 1;
                else l = mid + 1;
            } else if (nums[mid] < target) l = mid + 1;
            else r = mid - 1;
        }
        return ans;
    }
public:
    vector<int> searchRange(vector<int>& nums, int target) {
        return {findBound(nums, target, true), findBound(nums, target, false)};
    }
};`,
        java: `class Solution {
    private int findBound(int[] nums, int target, boolean isFirst) {
        int l = 0, r = nums.length - 1, ans = -1;
        while (l <= r) {
            int mid = l + (r - l) / 2;
            if (nums[mid] == target) {
                ans = mid;
                if (isFirst) r = mid - 1;
                else l = mid + 1;
            } else if (nums[mid] < target) l = mid + 1;
            else r = mid - 1;
        }
        return ans;
    }
    public int[] searchRange(int[] nums, int target) {
        return new int[]{findBound(nums, target, true), findBound(nums, target, false)};
    }
}`,
        python: `class Solution:
    def searchRange(self, nums: list[int], target: int) -> list[int]:
        def find_bound(is_first: bool) -> int:
            l, r, ans = 0, len(nums) - 1, -1
            while l <= r:
                mid = (l + r) // 2
                if nums[mid] == target:
                    ans = mid
                    if is_first:
                        r = mid - 1
                    else:
                        l = mid + 1
                elif nums[mid] < target:
                    l = mid + 1
                else:
                    r = mid - 1
            return ans
        return [find_bound(True), find_bound(False)]`,
      },
    },
  },

  // ===================== SORTING =====================
  {
    title: 'Sort Colors',
    slug: 'sort-colors',
    topic: 'Sorting',
    pattern: 'Dutch National Flag (3-Way Partition)',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/sort-colors/',
    problemStatement:
      'Given an array `nums` with `n` objects colored red (`0`), white (`1`), or blue (`2`), sort them in-place so that objects of the same color are adjacent in the order `0, 1, 2`. Do not use the library sort.',
    constraints: ['1 <= n <= 300', 'nums[i] is 0, 1, or 2.'],
    examples: [
      {
        input: 'nums = [2, 0, 2, 1, 1, 0]',
        output: '[0, 0, 1, 1, 2, 2]',
        explanation: 'All 0s, then 1s, then 2s.',
      },
      {
        input: 'nums = [2, 0, 1]',
        output: '[0, 1, 2]',
        explanation: 'Sorted in one pass.',
      },
    ],
    bruteForce: {
      approach: 'Counting Sort (Two Passes)',
      explanation:
        'Count how many 0s, 1s, and 2s exist in the first pass, then overwrite the array with the right count of each in the second pass.',
      timeComplexity: 'O(n) (2 passes)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    void sortColors(vector<int>& nums) {
        int cnt[3] = {0, 0, 0};
        for (int x : nums) cnt[x]++;
        int idx = 0;
        for (int c = 0; c < 3; c++) {
            while (cnt[c]--) nums[idx++] = c;
        }
    }
};`,
        java: `class Solution {
    public void sortColors(int[] nums) {
        int[] cnt = new int[3];
        for (int x : nums) cnt[x]++;
        int idx = 0;
        for (int c = 0; c < 3; c++) {
            while (cnt[c]-- > 0) nums[idx++] = c;
        }
    }
}`,
        python: `class Solution:
    def sortColors(self, nums: list[int]) -> None:
        cnt = [0, 0, 0]
        for x in nums:
            cnt[x] += 1
        idx = 0
        for color in range(3):
            for _ in range(cnt[color]):
                nums[idx] = color
                idx += 1`,
      },
    },
    optimized: {
      approach: 'Dutch National Flag Algorithm (One Pass)',
      explanation:
        'Maintain `low` (boundary for 0s), `mid` (current), and `high` (boundary for 2s). Swap 0s to `low`, skip 1s, and swap 2s to `high` (without advancing `mid` since the swapped-in element is unexamined).',
      timeComplexity: 'O(n) (1 pass)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    void sortColors(vector<int>& nums) {
        int low = 0, mid = 0, high = (int)nums.size() - 1;
        while (mid <= high) {
            if (nums[mid] == 0) swap(nums[low++], nums[mid++]);
            else if (nums[mid] == 1) mid++;
            else swap(nums[mid], nums[high--]);
        }
    }
};`,
        java: `class Solution {
    public void sortColors(int[] nums) {
        int low = 0, mid = 0, high = nums.length - 1;
        while (mid <= high) {
            if (nums[mid] == 0) {
                int t = nums[low]; nums[low++] = nums[mid]; nums[mid++] = t;
            } else if (nums[mid] == 1) {
                mid++;
            } else {
                int t = nums[mid]; nums[mid] = nums[high]; nums[high--] = t;
            }
        }
    }
}`,
        python: `class Solution:
    def sortColors(self, nums: list[int]) -> None:
        low = mid = 0
        high = len(nums) - 1
        while mid <= high:
            if nums[mid] == 0:
                nums[low], nums[mid] = nums[mid], nums[low]
                low += 1
                mid += 1
            elif nums[mid] == 1:
                mid += 1
            else:
                nums[mid], nums[high] = nums[high], nums[mid]
                high -= 1`,
      },
    },
  },
  {
    title: 'Merge Intervals',
    slug: 'merge-intervals',
    topic: 'Sorting',
    pattern: 'Sort by Start & Merge',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/merge-intervals/',
    problemStatement:
      'Given an array of `intervals` where `intervals[i] = [start_i, end_i]`, merge all overlapping intervals and return an array of the non-overlapping intervals that cover all the intervals in the input.',
    constraints: ['1 <= intervals.length <= 10^4', '0 <= start_i <= end_i <= 10^4'],
    examples: [
      {
        input: 'intervals = [[1,3],[2,6],[8,10],[15,18]]',
        output: '[[1,6],[8,10],[15,18]]',
        explanation: '[1,3] and [2,6] overlap and merge into [1,6].',
      },
      {
        input: 'intervals = [[1,4],[4,5]]',
        output: '[[1,5]]',
        explanation: 'Touching endpoints count as overlapping.',
      },
    ],
    bruteForce: {
      approach: 'Repeatedly Pairwise Merge Until Stable',
      explanation:
        'Without sorting, repeatedly check every pair of intervals for overlap and merge them in a loop until a full pass makes no merges.',
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(n)',
      code: {
        cpp: `class Solution {
    bool overlaps(const vector<int>& a, const vector<int>& b) {
        return a[0] <= b[1] && b[0] <= a[1];
    }
public:
    vector<vector<int>> merge(vector<vector<int>>& intervals) {
        vector<vector<int>> res;
        for (auto& cur : intervals) {
            bool merged = true;
            while (merged) {
                merged = false;
                for (int i = 0; i < res.size(); i++) {
                    if (overlaps(cur, res[i])) {
                        cur[0] = min(cur[0], res[i][0]);
                        cur[1] = max(cur[1], res[i][1]);
                        res.erase(res.begin() + i);
                        merged = true;
                        break;
                    }
                }
            }
            res.push_back(cur);
        }
        return res;
    }
};`,
        java: `class Solution {
    public int[][] merge(int[][] intervals) {
        List<int[]> res = new ArrayList<>();
        for (int[] cur : intervals) {
            boolean merged = true;
            while (merged) {
                merged = false;
                for (int i = 0; i < res.size(); i++) {
                    int[] r = res.get(i);
                    if (cur[0] <= r[1] && r[0] <= cur[1]) {
                        cur[0] = Math.min(cur[0], r[0]);
                        cur[1] = Math.max(cur[1], r[1]);
                        res.remove(i);
                        merged = true;
                        break;
                    }
                }
            }
            res.add(cur);
        }
        return res.toArray(new int[0][]);
    }
}`,
        python: `class Solution:
    def merge(self, intervals: list[list[int]]) -> list[list[int]]:
        res = []
        for cur in intervals:
            cur = cur[:]
            merged = True
            while merged:
                merged = False
                for i, r in enumerate(res):
                    if cur[0] <= r[1] and r[0] <= cur[1]:
                        cur = [min(cur[0], r[0]), max(cur[1], r[1])]
                        res.pop(i)
                        merged = True
                        break
            res.append(cur)
        return res`,
      },
    },
    optimized: {
      approach: 'Sort by Start Time + Linear Sweep',
      explanation:
        'Sort intervals by start time. Traverse once: if the current interval overlaps the last merged interval (`cur[0] <= last[1]`), extend `last[1] = max(last[1], cur[1])`; otherwise append it.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n) for output',
      code: {
        cpp: `class Solution {
public:
    vector<vector<int>> merge(vector<vector<int>>& intervals) {
        sort(intervals.begin(), intervals.end());
        vector<vector<int>> res;
        for (auto& cur : intervals) {
            if (res.empty() || cur[0] > res.back()[1]) {
                res.push_back(cur);
            } else {
                res.back()[1] = max(res.back()[1], cur[1]);
            }
        }
        return res;
    }
};`,
        java: `class Solution {
    public int[][] merge(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
        List<int[]> res = new ArrayList<>();
        for (int[] cur : intervals) {
            if (res.isEmpty() || cur[0] > res.get(res.size() - 1)[1]) {
                res.add(cur);
            } else {
                res.get(res.size() - 1)[1] = Math.max(res.get(res.size() - 1)[1], cur[1]);
            }
        }
        return res.toArray(new int[0][]);
    }
}`,
        python: `class Solution:
    def merge(self, intervals: list[list[int]]) -> list[list[int]]:
        intervals.sort(key=lambda x: x[0])
        res = []
        for start, end in intervals:
            if not res or start > res[-1][1]:
                res.append([start, end])
            else:
                res[-1][1] = max(res[-1][1], end)
        return res`,
      },
    },
  },
  {
    title: 'Kth Largest Element in an Array',
    slug: 'kth-largest-element-in-an-array',
    topic: 'Sorting',
    pattern: 'Min-Heap / Partial Sorting',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/kth-largest-element-in-an-array/',
    problemStatement:
      'Given an integer array `nums` and an integer `k`, return the `k`-th largest element in the array (in sorted order, not the `k`-th distinct element).',
    constraints: ['1 <= k <= nums.length <= 10^5', '-10^4 <= nums[i] <= 10^4'],
    examples: [
      {
        input: 'nums = [3, 2, 1, 5, 6, 4], k = 2',
        output: '5',
        explanation: 'Sorted descending: [6, 5, 4, 3, 2, 1], 2nd largest is 5.',
      },
      {
        input: 'nums = [3, 2, 3, 1, 2, 4, 5, 5, 6], k = 4',
        output: '4',
        explanation: '4th largest element is 4.',
      },
    ],
    bruteForce: {
      approach: 'Full Sort',
      explanation: 'Sort the entire array ascending and return `nums[n - k]`.',
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(1) or O(n)',
      code: {
        cpp: `class Solution {
public:
    int findKthLargest(vector<int>& nums, int k) {
        sort(nums.begin(), nums.end());
        return nums[nums.size() - k];
    }
};`,
        java: `class Solution {
    public int findKthLargest(int[] nums, int k) {
        Arrays.sort(nums);
        return nums[nums.length - k];
    }
}`,
        python: `class Solution:
    def findKthLargest(self, nums: list[int], k: int) -> int:
        nums.sort()
        return nums[-k]`,
      },
    },
    optimized: {
      approach: 'Min-Heap of Size K',
      explanation:
        'Keep a min-heap capped at size `k`. Push each element; if heap size exceeds `k`, pop the smallest. After scanning all items, the top of the heap is the `k`-th largest element.',
      timeComplexity: 'O(n log k)',
      spaceComplexity: 'O(k)',
      code: {
        cpp: `class Solution {
public:
    int findKthLargest(vector<int>& nums, int k) {
        priority_queue<int, vector<int>, greater<int>> minHeap;
        for (int x : nums) {
            minHeap.push(x);
            if (minHeap.size() > k) minHeap.pop();
        }
        return minHeap.top();
    }
};`,
        java: `class Solution {
    public int findKthLargest(int[] nums, int k) {
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        for (int x : nums) {
            pq.offer(x);
            if (pq.size() > k) pq.poll();
        }
        return pq.peek();
    }
}`,
        python: `import heapq

class Solution:
    def findKthLargest(self, nums: list[int], k: int) -> int:
        heap = []
        for x in nums:
            heapq.heappush(heap, x)
            if len(heap) > k:
                heapq.heappop(heap)
        return heap[0]`,
      },
    },
  },

  // ===================== RECURSION =====================
  {
    title: 'Fibonacci Number',
    slug: 'fibonacci-number',
    topic: 'Recursion',
    pattern: 'Base Case & State Optimization',
    difficulty: 'Easy',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/fibonacci-number/',
    problemStatement:
      'The Fibonacci sequence is defined as `F(0) = 0`, `F(1) = 1`, and `F(n) = F(n - 1) + F(n - 2)` for `n > 1`. Given `n`, calculate `F(n)`.',
    constraints: ['0 <= n <= 30'],
    examples: [
      { input: 'n = 2', output: '1', explanation: 'F(2) = F(1) + F(0) = 1.' },
      { input: 'n = 4', output: '3', explanation: 'F(4) = F(3) + F(2) = 2 + 1 = 3.' },
    ],
    bruteForce: {
      approach: 'Plain Recursion',
      explanation: 'Directly apply the recurrence relation, recomputing overlapping subproblems exponentially.',
      timeComplexity: 'O(2^n)',
      spaceComplexity: 'O(n) call stack',
      code: {
        cpp: `class Solution {
public:
    int fib(int n) {
        if (n <= 1) return n;
        return fib(n - 1) + fib(n - 2);
    }
};`,
        java: `class Solution {
    public int fib(int n) {
        if (n <= 1) return n;
        return fib(n - 1) + fib(n - 2);
    }
}`,
        python: `class Solution:
    def fib(self, n: int) -> int:
        if n <= 1:
            return n
        return self.fib(n - 1) + self.fib(n - 2)`,
      },
    },
    optimized: {
      approach: 'Iterative Rolling Variables',
      explanation: 'Since each state only depends on the previous two values, keep `prev2` and `prev1` and step forward from 2 to `n`.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      code: {
        cpp: `class Solution {
public:
    int fib(int n) {
        if (n <= 1) return n;
        int prev2 = 0, prev1 = 1;
        for (int i = 2; i <= n; i++) {
            int curr = prev1 + prev2;
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }
};`,
        java: `class Solution {
    public int fib(int n) {
        if (n <= 1) return n;
        int prev2 = 0, prev1 = 1;
        for (int i = 2; i <= n; i++) {
            int curr = prev1 + prev2;
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }
}`,
        python: `class Solution:
    def fib(self, n: int) -> int:
        if n <= 1:
            return n
        prev2, prev1 = 0, 1
        for _ in range(2, n + 1):
            prev2, prev1 = prev1, prev1 + prev2
        return prev1`,
      },
    },
  },
  {
    title: 'Subsets',
    slug: 'subsets',
    topic: 'Recursion',
    pattern: 'Include / Exclude Backtracking',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/subsets/',
    problemStatement:
      'Given an integer array `nums` of unique elements, return all possible subsets (the power set). The solution set must not contain duplicate subsets.',
    constraints: ['1 <= nums.length <= 10', '-10 <= nums[i] <= 10', 'All numbers are unique.'],
    examples: [
      {
        input: 'nums = [1, 2, 3]',
        output: '[[], [1], [2], [1,2], [3], [1,3], [2,3], [1,2,3]]',
        explanation: 'There are 2^3 = 8 subsets in total.',
      },
    ],
    bruteForce: {
      approach: 'Bitmask Enumeration',
      explanation:
        'Loop `mask` from `0` to `2^n - 1`. Each bit `j` tells whether `nums[j]` is included in the current subset.',
      timeComplexity: 'O(n * 2^n)',
      spaceComplexity: 'O(n * 2^n)',
      code: {
        cpp: `class Solution {
public:
    vector<vector<int>> subsets(vector<int>& nums) {
        int n = nums.size(), total = 1 << n;
        vector<vector<int>> res;
        for (int mask = 0; mask < total; mask++) {
            vector<int> sub;
            for (int j = 0; j < n; j++) {
                if (mask & (1 << j)) sub.push_back(nums[j]);
            }
            res.push_back(sub);
        }
        return res;
    }
};`,
        java: `class Solution {
    public List<List<Integer>> subsets(int[] nums) {
        int n = nums.length, total = 1 << n;
        List<List<Integer>> res = new ArrayList<>();
        for (int mask = 0; mask < total; mask++) {
            List<Integer> sub = new ArrayList<>();
            for (int j = 0; j < n; j++) {
                if ((mask & (1 << j)) != 0) sub.add(nums[j]);
            }
            res.add(sub);
        }
        return res;
    }
}`,
        python: `class Solution:
    def subsets(self, nums: list[int]) -> list[list[int]]:
        n = len(nums)
        res = []
        for mask in range(1 << n):
            res.append([nums[j] for j in range(n) if mask & (1 << j)])
        return res`,
      },
    },
    optimized: {
      approach: 'Recursive Backtracking (Choose / Undo)',
      explanation:
        'At index `idx`, recursively build all subsets without copying unnecessarily: record the current path, then for each `i >= idx`, pick `nums[i]`, recurse on `i + 1`, and pop to backtrack.',
      timeComplexity: 'O(n * 2^n)',
      spaceComplexity: 'O(n) auxiliary stack',
      code: {
        cpp: `class Solution {
    void dfs(int idx, vector<int>& nums, vector<int>& path, vector<vector<int>>& res) {
        res.push_back(path);
        for (int i = idx; i < nums.size(); i++) {
            path.push_back(nums[i]);
            dfs(i + 1, nums, path, res);
            path.pop_back();
        }
    }
public:
    vector<vector<int>> subsets(vector<int>& nums) {
        vector<vector<int>> res;
        vector<int> path;
        dfs(0, nums, path, res);
        return res;
    }
};`,
        java: `class Solution {
    private void dfs(int idx, int[] nums, List<Integer> path, List<List<Integer>> res) {
        res.add(new ArrayList<>(path));
        for (int i = idx; i < nums.length; i++) {
            path.add(nums[i]);
            dfs(i + 1, nums, path, res);
            path.remove(path.size() - 1);
        }
    }
    public List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> res = new ArrayList<>();
        dfs(0, nums, new ArrayList<>(), res);
        return res;
    }
}`,
        python: `class Solution:
    def subsets(self, nums: list[int]) -> list[list[int]]:
        res, path = [], []
        def dfs(idx: int):
            res.append(path[:])
            for i in range(idx, len(nums)):
                path.append(nums[i])
                dfs(i + 1)
                path.pop()
        dfs(0)
        return res`,
      },
    },
  },
  {
    title: 'Generate Parentheses',
    slug: 'generate-parentheses',
    topic: 'Recursion',
    pattern: 'Pruned Backtracking',
    difficulty: 'Medium',
    source: 'LeetCode',
    sourceUrl: 'https://leetcode.com/problems/generate-parentheses/',
    problemStatement:
      'Given `n` pairs of parentheses, write a function to generate all combinations of well-formed parentheses.',
    constraints: ['1 <= n <= 8'],
    examples: [
      {
        input: 'n = 3',
        output: '["((()))","(()())","(())()","()(())","()()()"]',
        explanation: 'All 5 valid combinations of 3 pairs.',
      },
      { input: 'n = 1', output: '["()"]', explanation: 'Only one valid pair.' },
    ],
    bruteForce: {
      approach: 'Generate All 2^(2n) Strings & Validate',
      explanation:
        'Recursively append `(` or `)` until length reaches `2*n`, then validate each finished string with a balance counter.',
      timeComplexity: 'O(n * 2^(2n))',
      spaceComplexity: 'O(n)',
      code: {
        cpp: `class Solution {
    bool valid(const string& s) {
        int bal = 0;
        for (char c : s) {
            bal += (c == '(' ? 1 : -1);
            if (bal < 0) return false;
        }
        return bal == 0;
    }
    void gen(string& cur, int n, vector<string>& res) {
        if (cur.size() == 2 * n) {
            if (valid(cur)) res.push_back(cur);
            return;
        }
        cur.push_back('('); gen(cur, n, res); cur.pop_back();
        cur.push_back(')'); gen(cur, n, res); cur.pop_back();
    }
public:
    vector<string> generateParenthesis(int n) {
        vector<string> res;
        string cur;
        gen(cur, n, res);
        return res;
    }
};`,
        java: `class Solution {
    private boolean valid(StringBuilder s) {
        int bal = 0;
        for (int i = 0; i < s.length(); i++) {
            bal += s.charAt(i) == '(' ? 1 : -1;
            if (bal < 0) return false;
        }
        return bal == 0;
    }
    private void gen(StringBuilder cur, int n, List<String> res) {
        if (cur.length() == 2 * n) {
            if (valid(cur)) res.add(cur.toString());
            return;
        }
        cur.append('('); gen(cur, n, res); cur.deleteCharAt(cur.length() - 1);
        cur.append(')'); gen(cur, n, res); cur.deleteCharAt(cur.length() - 1);
    }
    public List<String> generateParenthesis(int n) {
        List<String> res = new ArrayList<>();
        gen(new StringBuilder(), n, res);
        return res;
    }
}`,
        python: `class Solution:
    def generateParenthesis(self, n: int) -> list[str]:
        res = []
        def valid(s: str) -> bool:
            bal = 0
            for c in s:
                bal += 1 if c == '(' else -1
                if bal < 0:
                    return False
            return bal == 0
        def gen(cur: str):
            if len(cur) == 2 * n:
                if valid(cur):
                    res.append(cur)
                return
            gen(cur + '(')
            gen(cur + ')')
        gen('')
        return res`,
      },
    },
    optimized: {
      approach: 'Backtracking With Open/Close Pruning',
      explanation:
        'Only add `(` while `open < n`, and only add `)` while `close < open`. Every completed string is guaranteed valid, pruning all invalid branches early (Catalan count).',
      timeComplexity: 'O(4^n / sqrt(n))',
      spaceComplexity: 'O(n) auxiliary',
      code: {
        cpp: `class Solution {
    void dfs(int open, int close, int n, string& cur, vector<string>& res) {
        if (cur.size() == 2 * n) {
            res.push_back(cur);
            return;
        }
        if (open < n) {
            cur.push_back('(');
            dfs(open + 1, close, n, cur, res);
            cur.pop_back();
        }
        if (close < open) {
            cur.push_back(')');
            dfs(open, close + 1, n, cur, res);
            cur.pop_back();
        }
    }
public:
    vector<string> generateParenthesis(int n) {
        vector<string> res;
        string cur;
        dfs(0, 0, n, cur, res);
        return res;
    }
};`,
        java: `class Solution {
    private void dfs(int open, int close, int n, StringBuilder cur, List<String> res) {
        if (cur.length() == 2 * n) {
            res.add(cur.toString());
            return;
        }
        if (open < n) {
            cur.append('(');
            dfs(open + 1, close, n, cur, res);
            cur.deleteCharAt(cur.length() - 1);
        }
        if (close < open) {
            cur.append(')');
            dfs(open, close + 1, n, cur, res);
            cur.deleteCharAt(cur.length() - 1);
        }
    }
    public List<String> generateParenthesis(int n) {
        List<String> res = new ArrayList<>();
        dfs(0, 0, n, new StringBuilder(), res);
        return res;
    }
}`,
        python: `class Solution:
    def generateParenthesis(self, n: int) -> list[str]:
        res = []
        def dfs(open_cnt: int, close_cnt: int, path: list[str]):
            if len(path) == 2 * n:
                res.append("".join(path))
                return
            if open_cnt < n:
                path.append('(')
                dfs(open_cnt + 1, close_cnt, path)
                path.pop()
            if close_cnt < open_cnt:
                path.append(')')
                dfs(open_cnt, close_cnt + 1, path)
                path.pop()
        dfs(0, 0, [])
        return res`,
      },
    },
  },
];
