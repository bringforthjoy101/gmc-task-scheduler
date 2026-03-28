// Lightweight Task Scheduler
// Sorting, Grouping by Priority, Overlap Detection, and Complexity Analysis

// ==========================================
// SAMPLE TASK DATA
// ==========================================

const tasks = [
	{ name: 'Team Standup', startTime: 9, endTime: 10, priority: 'High' },
	{ name: 'Code Review', startTime: 10, endTime: 11, priority: 'Medium' },
	{ name: 'Design Meeting', startTime: 9.5, endTime: 11, priority: 'High' },
	{ name: 'Lunch Break', startTime: 12, endTime: 13, priority: 'Low' },
	{ name: 'Sprint Planning', startTime: 14, endTime: 15.5, priority: 'High' },
	{ name: 'Bug Fixing', startTime: 10.5, endTime: 12, priority: 'Medium' },
	{ name: 'Documentation', startTime: 15, endTime: 16, priority: 'Low' },
	{ name: 'Client Call', startTime: 13, endTime: 14, priority: 'High' },
	{ name: 'Testing', startTime: 16, endTime: 17, priority: 'Medium' },
	{ name: 'Deployment', startTime: 15.5, endTime: 17, priority: 'High' },
]

// ==========================================
// FEATURE 1: Sort Tasks by Start Time
// ==========================================

/*
 * Time Complexity:  O(n log n) — Array.sort() uses TimSort internally
 * Space Complexity: O(n) — creates a new array via slice() to avoid mutation
 *
 * We use a custom comparator to sort by startTime in ascending order.
 * If two tasks share the same startTime, they are sorted by endTime.
 */
function sortByStartTime(tasks) {
	return tasks.slice().sort((a, b) => {
		if (a.startTime !== b.startTime) {
			return a.startTime - b.startTime
		}
		return a.endTime - b.endTime
	})
}

// ==========================================
// FEATURE 2: Group Tasks by Priority
// ==========================================

/*
 * Time Complexity:  O(n) — single pass through the array
 * Space Complexity: O(n) — hash map stores references to all tasks
 *
 * Uses a plain object as a hash map for O(1) lookup/insert per priority key.
 * Each key maps to an array of tasks with that priority.
 */
function groupByPriority(tasks) {
	const groups = {}

	for (const task of tasks) {
		if (!groups[task.priority]) {
			groups[task.priority] = []
		}
		groups[task.priority].push(task)
	}

	return groups
}

// ==========================================
// FEATURE 3: Detect Overlapping Tasks
// ==========================================

/*
 * Time Complexity:  O(n log n) — dominated by the initial sort; the scan is O(n)
 * Space Complexity: O(n) — for the sorted copy and the overlaps result array
 *
 * Approach (Interval Scheduling Pattern):
 *   1. Sort tasks by start time — O(n log n)
 *   2. Scan consecutive pairs: if task[i].endTime > task[i+1].startTime,
 *      they overlap — O(n)
 *
 * This is more efficient than brute-force pairwise comparison which is O(n²).
 */
function detectOverlaps(tasks) {
	const sorted = sortByStartTime(tasks)
	const overlaps = []

	for (let i = 0; i < sorted.length - 1; i++) {
		if (sorted[i].endTime > sorted[i + 1].startTime) {
			overlaps.push([sorted[i], sorted[i + 1]])
		}
	}

	return overlaps
}

// ==========================================
// FEATURE 4 (Optional): Estimate Memory Usage
// ==========================================

/*
 * Time Complexity:  O(1) — constant calculation
 * Space Complexity: O(1) — no additional data structures
 *
 * Estimates memory based on typical JS object overhead:
 *   - Each object has ~56 bytes of overhead (hidden class, properties map)
 *   - Each string property: ~2 bytes per character + 40 bytes overhead
 *   - Each number property: 8 bytes
 *   - Average task name: ~15 characters
 *   - Priority string: ~6 characters
 */
function estimateMemoryUsage(taskCount) {
	const objectOverhead = 56
	const nameBytes = 15 * 2 + 40
	const priorityBytes = 6 * 2 + 40
	const numberBytes = 8
	const propertiesCount = 4

	const bytesPerTask = objectOverhead + nameBytes + priorityBytes + numberBytes * 2 + propertiesCount * 8

	const totalBytes = bytesPerTask * taskCount
	const totalKB = (totalBytes / 1024).toFixed(2)
	const totalMB = (totalBytes / (1024 * 1024)).toFixed(4)

	return { taskCount, bytesPerTask, totalBytes, totalKB, totalMB }
}

// ==========================================
// TESTING
// ==========================================

// --- Test 1: Sort by Start Time ---
console.log('========================================')
console.log('SORTED TASKS (by Start Time)')
console.log('========================================')
const sorted = sortByStartTime(tasks)
sorted.forEach((task) => {
	console.log(
		`  ${task.startTime.toString().padStart(5)}:00 - ${task.endTime.toString().padStart(5)}:00  |  [${task.priority.padEnd(6)}]  ${task.name}`
	)
})

// --- Test 2: Group by Priority ---
console.log('\n========================================')
console.log('TASKS GROUPED BY PRIORITY')
console.log('========================================')
const groups = groupByPriority(tasks)
for (const priority in groups) {
	console.log(`\n  ${priority} Priority (${groups[priority].length} tasks):`)
	groups[priority].forEach((task) => {
		console.log(`    - ${task.name} (${task.startTime}:00 - ${task.endTime}:00)`)
	})
}

// --- Test 3: Detect Overlapping Tasks ---
console.log('\n========================================')
console.log('OVERLAPPING TASKS')
console.log('========================================')
const overlaps = detectOverlaps(tasks)
if (overlaps.length === 0) {
	console.log('  No overlapping tasks found.')
} else {
	overlaps.forEach(([a, b]) => {
		console.log(`  CONFLICT: "${a.name}" (${a.startTime}-${a.endTime}) overlaps with "${b.name}" (${b.startTime}-${b.endTime})`)
	})
}
console.log(`\n  Total conflicts: ${overlaps.length}`)

// --- Test 4: Memory Estimation ---
console.log('\n========================================')
console.log('MEMORY USAGE ESTIMATION')
console.log('========================================')
const sizes = [10, 100, 1000, 10000, 100000]
sizes.forEach((count) => {
	const mem = estimateMemoryUsage(count)
	console.log(`  ${count.toString().padStart(6)} tasks  ->  ${mem.totalKB.padStart(10)} KB  (${mem.totalMB} MB)`)
})

// --- Complexity Summary ---
console.log('\n========================================')
console.log('COMPLEXITY ANALYSIS SUMMARY')
console.log('========================================')
console.log('  Function              | Time         | Space')
console.log('  ----------------------|--------------|-------')
console.log('  sortByStartTime()     | O(n log n)   | O(n)')
console.log('  groupByPriority()     | O(n)         | O(n)')
console.log('  detectOverlaps()      | O(n log n)   | O(n)')
console.log('  estimateMemoryUsage() | O(1)         | O(1)')
