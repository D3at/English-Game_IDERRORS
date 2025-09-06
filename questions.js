/**
 * IDERRORS - Enhanced Questions Database
 * Phrasal verbs with challenging synonymous options and anti-cheat measures
 */

const GAME_EXERCISES = [
    {
        id: "loop_control_01",
        title: "Loop Control Challenge", 
        code: "for(int i = 0; i < 5; i++) {\n    if(i == 3) {\n        ______;\n    }\n    System.out.println(\"Number: \" + i);\n}",
        phrasalVerb: "exit early = escape from a loop",
        explanation: "When you want to terminate completely from a loop, you 'exit early' from it.",
        error: "The loop won't terminate properly without the correct flow control statement.",
        options: ["terminate", "break", "exit"],
        correct: 1,
        executeResult: "Number: 0|Number: 1|Number: 2|[Loop terminated - exited early successfully]",
        difficulty: "beginner",
        programmingExamples: [
            "Use 'break' to exit loops when a condition is met",
            "Breaking out of nested loops requires labeled breaks in Java",
            "Exit early from loops to improve performance"
        ]
    },
    {
        id: "database_setup_01", 
        title: "Database Configuration",
        code: "public void initializeDatabase() {\n    connectionPool.______(dbConfig);\n    System.out.println(\"Database ready!\");\n}",
        phrasalVerb: "configure properly = initialize/prepare correctly",
        explanation: "Before using a database, you need to 'configure properly' the connection pool with settings.",
        error: "Cannot establish database connection without proper initialization method.",
        options: ["configure", "initialize", "establish"],
        correct: 1,
        executeResult: "Connection pool initializing...|Configuration loaded successfully|Database ready!|[Database configured properly]",
        difficulty: "intermediate",
        programmingExamples: [
            "Database connections must be configured before use", 
            "Properly configure environment variables for production",
            "Initialize configuration files during application startup"
        ]
    },
    {
        id: "exception_handling_01",
        title: "Exception Management", 
        code: "try {\n    result = processData();\n} catch(RuntimeException ex) {\n    logger.error(\"Issues ______ during processing\", ex);\n    handleFailure(ex);\n}",
        phrasalVerb: "surface unexpectedly = appear/arise without warning",
        explanation: "When problems 'surface unexpectedly' during execution, we log and handle them.",
        error: "Exception logging incomplete - missing description of how problems manifest.",
        options: ["occurred", "arose", "emerged"], 
        correct: 1,
        executeResult: "Processing started...|Runtime exception detected|Issues arose during processing|Error handled gracefully|System continues",
        difficulty: "intermediate",
        programmingExamples: [
            "Exceptions surface during runtime execution",
            "Memory issues arise with large datasets",
            "Edge cases emerge during thorough testing"
        ]
    },
    {
        id: "conditional_processing_01",
        title: "Conditional Array Processing",
        code: "int[] data = {1,2,3,4,5,6};\nfor(int value : data) {\n    if(value % 2 == 0) {\n        continue; // ______ even numbers\n    }\n    processOddNumber(value);\n}",
        phrasalVerb: "move past = bypass without processing", 
        explanation: "In conditional logic, we 'move past' elements that don't meet our criteria.",
        error: "Comment doesn't accurately describe the continue statement's behavior.",
        options: ["bypass", "ignore", "omit"],
        correct: 1, // Changed to "ignore" to avoid obvious connection
        executeResult: "Processing array: [1,2,3,4,5,6]|Ignoring: 2|Processing: 1|Ignoring: 4|Processing: 3|Ignoring: 6|Processing: 5|Result: [1,3,5]",
        difficulty: "beginner",
        programmingExamples: [
            "Use 'continue' to move past unwanted iterations",
            "Conditional logic helps ignore invalid data",
            "Move past null values when processing arrays"
        ]
    },
    {
        id: "object_initialization_01",
        title: "Service Initialization",
        code: "public class GameService {\n    public void startGameSession() {\n        playerRegistry = new HashMap<>();\n        // ______ player tracking system\n        playerRegistry.put(\"default\", new Player());\n    }\n}",
        phrasalVerb: "prepare infrastructure = establish/create foundation",
        explanation: "When starting a service, you 'prepare infrastructure' for necessary components.",
        error: "Comment needs to describe the action of establishing the tracking system.",
        options: ["establish", "create", "configure"],
        correct: 0,
        executeResult: "Game service starting...|Establishing player registry|Default player created|Player tracking system ready|Service initialized successfully",
        difficulty: "intermediate",
        programmingExamples: [
            "Establish data structures before processing",
            "Prepare infrastructure for scalable applications", 
            "Create foundation for complex systems"
        ]
    },
    {
        id: "memory_cleanup_01",
        title: "Resource Management",
        code: "public void cleanupResources() {\n    if(tempFiles != null) {\n        // ______ temporary files\n        tempFiles.clear();\n        tempFiles = null;\n    }\n}",
        phrasalVerb: "wipe clean = remove completely",
        explanation: "During cleanup, you 'wipe clean' temporary resources to free memory.",
        error: "Comment should describe the complete removal action.",
        options: ["remove", "delete", "purge"],
        correct: 2,
        executeResult: "Cleanup initiated|Checking temporary files|Purging file references|Memory freed|Cleanup complete",
        difficulty: "advanced",
        programmingExamples: [
            "Purge temporary files after processing",
            "Memory leaks occur when you don't wipe clean references",
            "Remove cached data periodically for optimal performance"
        ]
    },
    {
        id: "api_integration_01", 
        title: "External API Integration",
        code: "public void connectToAPI() {\n    try {\n        apiClient.authenticate(credentials);\n        // Connection ______ successfully \n        startDataSync();\n    } catch(AuthException e) {\n        handleAuthFailure(e);\n    }\n}",
        phrasalVerb: "work out = succeed/function properly",
        explanation: "When an API connection 'works out', it means the authentication succeeded.",
        error: "Comment needs to describe successful connection establishment.",
        options: ["established", "succeeded", "completed"],
        correct: 1,
        executeResult: "Authenticating with API|Credentials validated|Connection succeeded|Data sync started|Integration complete",
        difficulty: "advanced",
        programmingExamples: [
            "Network requests work out after authentication",
            "Data synchronization succeeds when connection is stable",
            "API responses complete with proper timeout handling"
        ]
    },
    {
        id: "data_validation_01",
        title: "Input Validation",
        code: "public boolean validateInput(String data) {\n    if(data == null || data.trim().isEmpty()) {\n        // ______ invalid input\n        return false;\n    }\n    return processValidData(data);\n}",
        phrasalVerb: "filter out = reject/exclude systematically",
        explanation: "In validation, you 'filter out' data that doesn't meet the requirements.",
        error: "Comment should describe the rejection of invalid data.",
        options: ["reject", "exclude", "dismiss"],
        correct: 0,
        executeResult: "Validating input data|Null check: passed|Empty check: passed|Rejecting invalid format|Validation failed",
        difficulty: "beginner",
        programmingExamples: [
            "Input validation filters out malicious data",
            "Type checking helps reject runtime errors",
            "Unit tests exclude regression bugs"
        ]
    },
    {
        id: "thread_management_01",
        title: "Thread Synchronization",
        code: "public synchronized void processQueue() {\n    while(!taskQueue.isEmpty()) {\n        Task task = taskQueue.poll();\n        if(task.isReady()) {\n            // ______ task execution\n            task.execute();\n        }\n    }\n}",
        phrasalVerb: "kick off = start/initiate",
        explanation: "In thread management, you 'kick off' task execution when conditions are met.",
        error: "Comment needs to describe the initiation of task processing.",
        options: ["initiate", "trigger", "launch"],
        correct: 0,
        executeResult: "Queue processing started|Task found: DataProcessor|Task ready: true|Initiating task execution|Task completed successfully",
        difficulty: "advanced",
        programmingExamples: [
            "Kick off background processes for better performance",
            "Initiate thread execution when resources are available",
            "Trigger asynchronous operations safely"
        ]
    },
    {
        id: "error_recovery_01",
        title: "System Recovery",
        code: "public void handleSystemFailure() {\n    logger.error(\"System failure detected\");\n    try {\n        backupSystem.______();\n        // Recovery process initiated\n    } catch(Exception e) {\n        escalateToAdmin(e);\n    }\n}",
        phrasalVerb: "step in = take over/substitute",
        explanation: "When the main system fails, the backup system 'steps in' to maintain operations.",
        error: "Method call missing - backup system needs to substitute for failed primary.",
        options: ["takeover", "substitute", "activate"],
        correct: 2,
        executeResult: "System failure detected|Backup system activating|Primary systems offline|Recovery mode: active|Operations restored",
        difficulty: "advanced", 
        programmingExamples: [
            "Backup systems step in during primary failures",
            "Failover mechanisms activate when errors occur",
            "Recovery processes substitute for failed components"
        ]
    }
];

// Game configuration
const GAME_CONFIG = {
    DEFAULT_QUESTION_COUNT: 10, // Use all available questions
    MIN_QUESTIONS: 5,
    MAX_QUESTIONS: 20,
    DIFFICULTIES: ['beginner', 'intermediate', 'advanced']
};

/**
 * Get exercise by ID
 */
function getExerciseById(id) {
    return GAME_EXERCISES.find(exercise => exercise.id === id);
}

/**
 * Get exercises by difficulty
 */
function getExercisesByDifficulty(difficulty) {
    return GAME_EXERCISES.filter(exercise => exercise.difficulty === difficulty);
}

/**
 * Get random exercise set for game
 */
function getRandomExerciseSet(count = GAME_CONFIG.DEFAULT_QUESTION_COUNT) {
    const maxCount = Math.min(count, GAME_EXERCISES.length);
    const shuffled = [...GAME_EXERCISES].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, maxCount);
}

/**
 * Get sequential exercise set (for consistent difficulty progression)
 */
function getSequentialExerciseSet(count = GAME_CONFIG.DEFAULT_QUESTION_COUNT) {
    const maxCount = Math.min(count, GAME_EXERCISES.length);
    return GAME_EXERCISES.slice(0, maxCount);
}

/**
 * Get balanced exercise set - FIXED VERSION
 */
function getBalancedExerciseSet(count) {
    // If no count specified, use ALL exercises
    if (!count || count >= GAME_EXERCISES.length) {
        return [...GAME_EXERCISES].sort(() => 0.5 - Math.random());
    }
    
    // Otherwise create balanced set with specified count
    const maxCount = Math.min(count, GAME_EXERCISES.length);
    const beginnerCount = Math.ceil(maxCount * 0.3);
    const intermediateCount = Math.ceil(maxCount * 0.4);
    const advancedCount = maxCount - beginnerCount - intermediateCount;
    
    const beginners = getExercisesByDifficulty('beginner').slice(0, beginnerCount);
    const intermediates = getExercisesByDifficulty('intermediate').slice(0, intermediateCount);
    const advanced = getExercisesByDifficulty('advanced').slice(0, advancedCount);
    
    const balanced = [...beginners, ...intermediates, ...advanced];
    return balanced.sort(() => 0.5 - Math.random());
}

/**
 * Get exercise by index for sequential gameplay
 */
function getExerciseByIndex(index) {
    if (index >= 0 && index < GAME_EXERCISES.length) {
        return GAME_EXERCISES[index];
    }
    return null;
}

/**
 * Validate answer for an exercise
 */
function validateExerciseAnswer(exerciseId, answerIndex) {
    const exercise = getExerciseById(exerciseId);
    if (!exercise) return null;
    
    return {
        correct: answerIndex === exercise.correct,
        correctAnswer: exercise.options[exercise.correct],
        explanation: exercise.explanation,
        phrasalVerb: exercise.phrasalVerb,
        difficulty: exercise.difficulty,
        programmingExamples: exercise.programmingExamples || []
    };
}

/**
 * Get total available exercises count
 */
function getTotalExercisesCount() {
    return GAME_EXERCISES.length;
}

/**
 * Get game configuration
 */
function getGameConfig() {
    return { ...GAME_CONFIG };
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        GAME_EXERCISES,
        GAME_CONFIG,
        getExerciseById,
        getExercisesByDifficulty, 
        getRandomExerciseSet,
        getSequentialExerciseSet,
        getBalancedExerciseSet,
        getExerciseByIndex,
        validateExerciseAnswer,
        getTotalExercisesCount,
        getGameConfig
    };
}