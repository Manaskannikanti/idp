// Initialize Lucide Icons
try {
    lucide.createIcons();
} catch (e) {
    console.warn("Lucide icons failed to load:", e);
}

// --- STATE MANAGEMENT ---
let selectedGoal = 'skills';
let savedSkills = []; // Stores added skills and their activities (Skill Growth flow)
let currentEditingSkill = null; // Name of the skill currently open in the active box (or '__personal_dev__', '__perf_goal__')
let milestonesList = []; // Active milestones in the editor
let personalSkillsTagged = []; // Tagged skills (Personal Dev flow)
let personalMilestonesList = []; // Milestones for Personal Dev activity
let personalActivityType = 'Certifications'; // Activity type for Personal Dev activity
let perfMilestonesList = []; // Milestones for Performance Goal activity
let perfActivityType = 'Certifications'; // Activity type for Performance Goal activity
let selectedAiOption = null; // Selected intermediate AI option ('known' or 'explore')
let selectedSuggestion = null; // Selected suggestion ('java', 'presentation', 'confidence')
let selectedActivities = []; // Selected activities in the AI activity selection screen
let allPlans = [
    {
        title: "Skill Enhancement",
        type: "Personal",
        outcome: "Become a Senior Backend Engineer",
        createdBy: "Perform Admin",
        createdFor: "Joy",
        status: "Pending",
        progress: "10%",
        visibility: "manager",
        activities: [
            {
                name: "Advanced Java principles certification",
                type: "Certifications",
                startDate: "2026-05-23",
                endDate: "2026-12-31",
                milestones: [
                    { name: "Core Syntax Mastery", date: "2026-06-15", weight: 10, completed: true },
                    { name: "Syntax Application", date: "2026-07-20", weight: 50, completed: false },
                    { name: "Final Build", date: "2026-08-30", weight: 40, completed: false }
                ]
            }
        ]
    }
]; // Stores all created plans, seeded with mock plan

// --- SELECTORS ---
const coachSidebar = document.getElementById('coach-sidebar');
const mainCanvas = document.getElementById('main-canvas');
const selectionScreen = document.getElementById('selection-screen');
const createPlanScreen = document.getElementById('create-plan-screen');
const aiGuideStartScreen = document.getElementById('ai-guide-start-screen');

// Goal selection elements
const goalCards = document.querySelectorAll('.goal-item-card:not(.ai-option-card):not(.suggestion-card):not(.ai-activity-card)');
const btnContinue = document.getElementById('btn-continue');
const btnAiGuide = document.getElementById('btn-ai-guide');

// Dashboard Elements
const tabIdp = document.getElementById('tab-idp');
const tabMyPlans = document.getElementById('tab-my-plans');
const myPlansScreen = document.getElementById('my-plans-screen');
const plansTableBody = document.getElementById('plans-table-body');
const plansDashboardSearch = document.getElementById('plans-dashboard-search');

// Intermediate Screen elements
const btnBackToStart = document.getElementById('btn-back-to-start');
const btnAiOptContinue = document.getElementById('btn-ai-opt-continue');

// Suggestions Screen elements
const aiSuggestionsScreen = document.getElementById('ai-suggestions-screen');
const btnBackToAiStart = document.getElementById('btn-back-to-ai-start');
const btnSuggestionsContinue = document.getElementById('btn-suggestions-continue');
const suggestionCards = document.querySelectorAll('.suggestion-card');

// Activities Selection Screen elements
const aiActivitiesScreen = document.getElementById('ai-activities-screen');
const btnBackToSuggestions = document.getElementById('btn-back-to-suggestions');
const btnActivitiesContinue = document.getElementById('btn-activities-continue');
const activitiesScreenSubtitle = document.getElementById('activities-screen-subtitle');
const filterPills = document.querySelectorAll('.activity-filter-pill');
const customActivityInput = document.getElementById('custom-activity-input');
const btnClearCustomActivity = document.getElementById('btn-clear-custom-activity');
const aiActivitiesHeadingText = document.getElementById('ai-activities-heading-text');
const btnSelectAllSuggestions = document.getElementById('btn-select-all-suggestions');
const aiSuggestedList = document.getElementById('ai-suggested-list');
const selectedActivitiesCount = document.getElementById('selected-activities-count');
const selectedActivitiesGrid = document.getElementById('selected-activities-grid');
const activitiesSelectedText = document.getElementById('activities-selected-text');

// Form Navigation elements
const btnBackToGoals = document.getElementById('btn-back-to-goals');
const btnCancelPlan = document.getElementById('btn-cancel-plan');
const btnSubmitPlan = document.getElementById('btn-submit-plan');
const planFormTitle = document.getElementById('plan-form-title');

// Section wrappers
const mainPlanFieldsWrapper = document.getElementById('main-plan-fields-wrapper');
const skillGrowthWrapper = document.getElementById('skill-growth-sections-wrapper');
const personalDevWrapper = document.getElementById('personal-dev-sections-wrapper');
const performanceGoalsWrapper = document.getElementById('performance-goals-sections-wrapper');
const bottomVisibilityContainer = document.getElementById('bottom-visibility-container');

// Skill Growth - Dropdown & Filters
const filterTabs = document.querySelectorAll('.filter-tab');
const skillsSearchInput = document.getElementById('skills-search-input');
const skillsDropdown = document.getElementById('skills-dropdown');
const clearSearchBtn = document.getElementById('clear-search-btn');

// Personal Development - Fields
const personalActivityInput = document.getElementById('personal-activity-input');
const personalStartDate = document.getElementById('personal-start-date');
const personalEndDate = document.getElementById('personal-end-date');
const btnPersonalAddMilestones = document.getElementById('btn-personal-add-milestones');
const personalSkillsSearchInput = document.getElementById('personal-skills-search-input');
const personalClearSearchBtn = document.getElementById('personal-clear-search-btn');
const personalSkillsPills = document.getElementById('personal-skills-pills');
const btnPersonalAddSkill = document.getElementById('btn-personal-add-skill');

// Performance Goals - Fields
const perfProgramSelect = document.getElementById('perf-program-select');
const perfGoalSelect = document.getElementById('perf-goal-select');
const perfPlanTitleInput = document.getElementById('perf-plan-title-input');
const perfActivityInput = document.getElementById('perf-activity-input');
const perfStartDate = document.getElementById('perf-start-date');
const perfEndDate = document.getElementById('perf-end-date');
const btnPerfAddMilestones = document.getElementById('btn-perf-add-milestones');

// Active Activity Editor elements (Shared)
const activeActivityBox = document.getElementById('active-activity-box');
const activeSkillTitle = document.getElementById('active-skill-title');
const btnDeleteActiveBox = document.getElementById('btn-delete-active-box');
const actTitleInput = document.getElementById('act-title');
const actTypeInput = document.getElementById('act-type');
const actStartDateInput = document.getElementById('act-start-date');
const actEndDateInput = document.getElementById('act-end-date');
const milestonesRowsContainer = document.getElementById('milestones-rows');
const btnAddMilestone = document.getElementById('btn-add-milestone');
const btnAddActivityLink = document.getElementById('btn-add-activity');
const btnSaveActivity = document.getElementById('btn-save-activity');
const weightageTotalBadge = document.getElementById('weightage-total-badge');

// Collapsed list elements (Skill Growth only)
const collapsedListSection = document.getElementById('collapsed-list-section');
const collapsedSkillsContainer = document.getElementById('collapsed-skills-container');

// Visibility buttons
const allVisibilityBtns = document.querySelectorAll('.visibility-switch-container .visibility-btn');
let selectedVisibility = 'me';

// --- GOAL CARD SELECTION ---
if (goalCards) {
    goalCards.forEach(card => {
        card.addEventListener('click', () => {
            goalCards.forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            selectedGoal = card.getAttribute('data-goal');
            if (btnContinue) {
                btnContinue.disabled = false;
                btnContinue.classList.add('active');
            }

            // Immediately transition to the plan form after a short flash of selected state (150ms)
            setTimeout(() => {
                openPlanForm();
            }, 150);
        });
    });
}

// --- ENTER CREATE PLAN FORM VIEW ---
function openPlanForm() {
    if (coachSidebar) coachSidebar.classList.add('collapsed');
    if (mainCanvas) mainCanvas.classList.add('expanded');
    
    const headerCenter = document.querySelector('.header-center');
    if (headerCenter) headerCenter.style.display = 'none';
    
    if (planFormTitle) {
        if (selectedGoal === 'skills') {
            planFormTitle.textContent = "Create plan for Skill Growth";
            if (mainPlanFieldsWrapper) mainPlanFieldsWrapper.style.display = 'block';
            if (skillGrowthWrapper) skillGrowthWrapper.style.display = 'block';
            if (personalDevWrapper) personalDevWrapper.style.display = 'none';
            if (performanceGoalsWrapper) performanceGoalsWrapper.style.display = 'none';
            if (bottomVisibilityContainer) bottomVisibilityContainer.style.display = 'block';
        } else if (selectedGoal === 'beyond') {
            planFormTitle.textContent = "Create plan for your personal Development";
            if (mainPlanFieldsWrapper) mainPlanFieldsWrapper.style.display = 'block';
            if (skillGrowthWrapper) skillGrowthWrapper.style.display = 'none';
            if (personalDevWrapper) personalDevWrapper.style.display = 'block';
            if (performanceGoalsWrapper) performanceGoalsWrapper.style.display = 'none';
            if (bottomVisibilityContainer) bottomVisibilityContainer.style.display = 'block';
        } else if (selectedGoal === 'performance') {
            planFormTitle.textContent = "Improve Performance Goals";
            if (mainPlanFieldsWrapper) mainPlanFieldsWrapper.style.display = 'none';
            if (skillGrowthWrapper) skillGrowthWrapper.style.display = 'none';
            if (personalDevWrapper) personalDevWrapper.style.display = 'none';
            if (performanceGoalsWrapper) performanceGoalsWrapper.style.display = 'block';
            if (bottomVisibilityContainer) bottomVisibilityContainer.style.display = 'none';
        }
    }
    
    if (selectionScreen) selectionScreen.classList.remove('active');
    if (aiGuideStartScreen) aiGuideStartScreen.classList.remove('active');
    if (aiSuggestionsScreen) aiSuggestionsScreen.classList.remove('active');
    if (aiActivitiesScreen) aiActivitiesScreen.classList.remove('active');
    
    setTimeout(() => {
        if (createPlanScreen) createPlanScreen.classList.add('active');
        updateSubmitButtonState();
    }, 150);
}

if (btnContinue) btnContinue.addEventListener('click', openPlanForm);

// --- LET AI GUIDE ME FLOW ---
if (btnAiGuide) {
    btnAiGuide.addEventListener('click', () => {
        if (coachSidebar) coachSidebar.classList.add('collapsed');
        if (mainCanvas) mainCanvas.classList.add('expanded');
        if (selectionScreen) selectionScreen.classList.remove('active');
        
        const headerCenter = document.querySelector('.header-center');
        if (headerCenter) headerCenter.style.display = 'none';
        
        setTimeout(() => {
            if (aiGuideStartScreen) aiGuideStartScreen.classList.add('active');
        }, 150);
    });
}

// Back from AI guide start screen to Selection screen
if (btnBackToStart) {
    btnBackToStart.addEventListener('click', () => {
        if (aiGuideStartScreen) aiGuideStartScreen.classList.remove('active');
        setTimeout(() => {
            if (coachSidebar) coachSidebar.classList.remove('collapsed');
            if (mainCanvas) mainCanvas.classList.remove('expanded');
            if (selectionScreen) selectionScreen.classList.add('active');
            
            const headerCenter = document.querySelector('.header-center');
            if (headerCenter) headerCenter.style.display = 'flex';
            
            // Reset selections
            document.querySelectorAll('.ai-option-card').forEach(c => {
                c.classList.remove('selected');
                c.style.removeProperty('border-color');
                c.style.removeProperty('box-shadow');
                const circle = c.querySelector('.ai-radio-circle');
                if (circle) {
                    circle.style.removeProperty('border-color');
                }
            });
            selectedAiOption = null;
            if (btnAiOptContinue) {
                btnAiOptContinue.disabled = true;
                btnAiOptContinue.style.backgroundColor = '#A3A3A3';
                btnAiOptContinue.style.cursor = 'not-allowed';
            }
        }, 150);
    });
}

// Direct click listener for AI option cards to select/toggle state
const aiOptionCards = document.querySelectorAll('.ai-option-card');
if (aiOptionCards) {
    aiOptionCards.forEach(card => {
        card.addEventListener('click', () => {
            if (card.classList.contains('disabled')) return;
            
            // Reset all option cards
            aiOptionCards.forEach(c => {
                c.classList.remove('selected');
                c.style.removeProperty('border-color');
                c.style.removeProperty('box-shadow');
                const circle = c.querySelector('.ai-radio-circle');
                if (circle) {
                    circle.style.removeProperty('border-color');
                }
            });
            
            // Select clicked card
            card.classList.add('selected');
            selectedAiOption = card.getAttribute('data-ai-opt');
            
            if (btnAiOptContinue) {
                btnAiOptContinue.disabled = false;
                btnAiOptContinue.style.backgroundColor = 'var(--text-primary)';
                btnAiOptContinue.style.cursor = 'pointer';
            }
        });
    });
}

// Continue from AI guide option screen
if (btnAiOptContinue) {
    btnAiOptContinue.addEventListener('click', () => {
        if (!selectedAiOption) return;
        
        if (selectedAiOption === 'explore') {
            // Option B: Help me figure it out -> transition to AI suggestions screen
            if (aiGuideStartScreen) aiGuideStartScreen.classList.remove('active');
            setTimeout(() => {
                if (aiSuggestionsScreen) aiSuggestionsScreen.classList.add('active');
            }, 150);
        } else {
            // Option A: I already know what I want to work on -> transition directly to plan form (Skill Growth)
            selectedGoal = 'skills';
            openPlanForm();
        }
    });
}

// Back from AI suggestions screen to AI option selection screen
if (btnBackToAiStart) {
    btnBackToAiStart.addEventListener('click', () => {
        if (aiSuggestionsScreen) aiSuggestionsScreen.classList.remove('active');
        setTimeout(() => {
            if (aiGuideStartScreen) aiGuideStartScreen.classList.add('active');
            
            // Reset suggestion selections
            if (suggestionCards) {
                suggestionCards.forEach(c => {
                    c.classList.remove('selected');
                });
            }
            selectedSuggestion = null;
            if (btnSuggestionsContinue) {
                btnSuggestionsContinue.disabled = true;
                btnSuggestionsContinue.style.backgroundColor = '#A3A3A3';
                btnSuggestionsContinue.style.cursor = 'not-allowed';
            }
        }, 150);
    });
}

// Click selection for AI suggestion cards
if (suggestionCards) {
    suggestionCards.forEach(card => {
        card.addEventListener('click', () => {
            suggestionCards.forEach(c => {
                c.classList.remove('selected');
            });
            
            card.classList.add('selected');
            selectedSuggestion = card.getAttribute('data-suggestion');
            
            if (btnSuggestionsContinue) {
                btnSuggestionsContinue.disabled = false;
                btnSuggestionsContinue.style.backgroundColor = '#2E2A24';
                btnSuggestionsContinue.style.cursor = 'pointer';
            }
        });
    });
}

// Suggested activities database
const SUGGESTIONS_DB = {
    java: {
        title: "Java",
        placeholder: "Enter a specific activity (e.g., Java SE 11 Professional Certificate)...",
        subtitle: "Choose one or more activity types for improving Java. This helps us structure your plan with specific milestones and resources.",
        heading: "Suggested activities for Java",
        activities: [
            {
                id: "java-cert",
                name: "Java SE certification",
                type: "Certificates",
                desc: "Recognized credential for strengthening Java fundamentals",
                milestones: [
                    { name: "Core Syntax Mastery Study", date: "2026-06-15", weight: 50 },
                    { name: "Practice Exam & Review", date: "2026-07-20", weight: 50 }
                ]
            },
            {
                id: "java-path",
                name: "Backend foundations learning path",
                type: "In-platform learning",
                desc: "Structured internal learning path for Java backend concepts",
                milestones: [
                    { name: "In-platform modules completion", date: "2026-07-10", weight: 60 },
                    { name: "Foundations Assessment", date: "2026-08-15", weight: 40 }
                ]
            },
            {
                id: "java-proj",
                name: "Build a small API project",
                type: "Hands-on",
                desc: "Apply Java concepts through a real project",
                milestones: [
                    { name: "Database Schema & API Design", date: "2026-07-05", weight: 35 },
                    { name: "API endpoints coding", date: "2026-08-10", weight: 65 }
                ]
            },
            {
                id: "java-mentor",
                name: "Learn with a senior backend engineer",
                type: "Mentoring",
                desc: "Guided support from an experienced internal expert",
                milestones: [
                    { name: "Weekly 1-on-1 progress check", date: "2026-07-15", weight: 50 },
                    { name: "Code Review & Pair Programming", date: "2026-08-30", weight: 50 }
                ]
            }
        ]
    },
    presentation: {
        title: "Presentation skills",
        placeholder: "Enter a specific activity (e.g., Public Speaking Masterclass)...",
        subtitle: "Choose one or more activity types for improving Presentation skills. This helps us structure your plan with specific milestones and resources.",
        heading: "Suggested activities for Presentation skills",
        activities: [
            {
                id: "pres-master",
                name: "Public Speaking Masterclass",
                type: "Certificates",
                desc: "Learn advanced speech structures and body language",
                milestones: [
                    { name: "Course video modules finish", date: "2026-07-05", weight: 50 },
                    { name: "Speech presentation recording", date: "2026-08-10", weight: 50 }
                ]
            },
            {
                id: "pres-story",
                name: "Slide design and storytelling",
                type: "In-platform learning",
                desc: "Interactive internal modules on presentation layout",
                milestones: [
                    { name: "Template outline build", date: "2026-07-20", weight: 50 },
                    { name: "Storyboarding exercise", date: "2026-08-15", weight: 50 }
                ]
            },
            {
                id: "pres-talk",
                name: "Deliver a team tech talk",
                type: "Hands-on",
                desc: "Present a tech topic to the immediate engineering team",
                milestones: [
                    { name: "Slide deck review checkpoint", date: "2026-07-15", weight: 40 },
                    { name: "Live talk session delivery", date: "2026-08-30", weight: 60 }
                ]
            },
            {
                id: "pres-coach",
                name: "Peer presentation coaching",
                type: "Mentoring",
                desc: "Get review and presentation feedback from a team lead",
                milestones: [
                    { name: "Dry run session with peer", date: "2026-07-10", weight: 50 },
                    { name: "Feedback evaluation sync", date: "2026-08-20", weight: 50 }
                ]
            }
        ]
    },
    confidence: {
        title: "Confidence in meetings",
        placeholder: "Enter a specific activity (e.g., Assertiveness Training)...",
        subtitle: "Choose one or more activity types for improving Confidence in meetings. This helps us structure your plan with specific milestones and resources.",
        heading: "Suggested activities for Confidence in meetings",
        activities: [
            {
                id: "conf-assert",
                name: "Assertive Communication Course",
                type: "Certificates",
                desc: "Develop confidence and presence in professional settings",
                milestones: [
                    { name: "Course videos complete", date: "2026-07-01", weight: 50 },
                    { name: "Interactive simulations review", date: "2026-08-01", weight: 50 }
                ]
            },
            {
                id: "conf-contrib",
                name: "Meeting contribution modules",
                type: "In-platform learning",
                desc: "Short modules on meeting formats and structures",
                milestones: [
                    { name: "Video module checkpoints completion", date: "2026-07-20", weight: 100 }
                ]
            },
            {
                id: "conf-lead",
                name: "Lead a meeting section",
                type: "Hands-on",
                desc: "Own and run a 15-minute section of the team weekly sync",
                milestones: [
                    { name: "Agenda design & prep", date: "2026-07-10", weight: 45 },
                    { name: "Meeting section facilitation", date: "2026-08-15", weight: 55 }
                ]
            },
            {
                id: "conf-sync",
                name: "Weekly 1-on-1 alignment sync",
                type: "Mentoring",
                desc: "Review meeting participation weekly with your manager",
                milestones: [
                    { name: "Pre-meeting preparation checklist", date: "2026-07-15", weight: 50 },
                    { name: "Post-meeting feedback debrief", date: "2026-08-30", weight: 50 }
                ]
            }
        ]
    }
};

let currentFilter = 'all';

// Render suggested list based on selected filter and suggestion type
function renderSuggestedActivitiesList() {
    if (!aiSuggestedList || !selectedSuggestion) return;
    aiSuggestedList.innerHTML = '';
    
    const db = SUGGESTIONS_DB[selectedSuggestion];
    if (!db) return;
    
    let list = db.activities;
    if (currentFilter !== 'all') {
        list = list.filter(a => a.type === currentFilter);
    }
    
    if (list.length === 0) {
        aiSuggestedList.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 24px 0; font-size: 13.5px;">No suggested activities found in this category.</div>`;
        return;
    }
    
    list.forEach(act => {
        const isSelected = selectedActivities.some(a => a.name === act.name);
        
        const card = document.createElement('div');
        card.className = `goal-item-card ai-activity-card ${isSelected ? 'selected' : ''}`;
        card.setAttribute('data-id', act.id);
        
        card.innerHTML = `
            <div class="suggestion-card-content">
                <span class="suggestion-tag ${getTagClass(act.type)}">${act.type}</span>
                <h3 class="suggestion-title" style="font-size: 15.5px; margin-bottom: 4px; font-weight: 700;">${act.name}</h3>
                <p class="suggestion-desc-1" style="font-size: 13px; color: var(--text-secondary); margin-bottom: 0;">${act.desc}</p>
            </div>
            <div class="ai-activity-checkbox"></div>
        `;
        
        card.addEventListener('click', () => {
            toggleActivitySelection(act);
        });
        
        aiSuggestedList.appendChild(card);
    });
}

function getTagClass(type) {
    if (type === 'Certificates') return 'tag-gap';
    if (type === 'Workshops' || type === 'In-platform learning') return 'tag-proficiency';
    return 'tag-personal';
}

function toggleActivitySelection(act) {
    const idx = selectedActivities.findIndex(a => a.name === act.name);
    if (idx !== -1) {
        selectedActivities.splice(idx, 1);
    } else {
        selectedActivities.push(act);
    }
    renderSelectedActivitiesGrid();
    renderSuggestedActivitiesList();
}

function renderSelectedActivitiesGrid() {
    if (!selectedActivitiesGrid) return;
    selectedActivitiesGrid.innerHTML = '';
    
    selectedActivitiesCount.textContent = `${selectedActivities.length} Activit${selectedActivities.length === 1 ? 'y' : 'ies'} added`;
    activitiesSelectedText.textContent = `${selectedActivities.length} activit${selectedActivities.length === 1 ? 'y' : 'ies'} selected`;
    
    if (selectedActivities.length === 0) {
        selectedActivitiesGrid.innerHTML = `<div style="grid-column: span 2; text-align: center; color: var(--text-muted); padding: 24px 0; border: 1.5px dashed var(--border); border-radius: 16px; font-size: 13.5px; width: 100%;">No activities selected yet. Pick from suggestions or enter your own above.</div>`;
        btnActivitiesContinue.disabled = true;
        btnActivitiesContinue.style.backgroundColor = '#A3A3A3';
        btnActivitiesContinue.style.cursor = 'not-allowed';
        btnActivitiesContinue.style.opacity = '0.5';
        return;
    }
    
    btnActivitiesContinue.disabled = false;
    btnActivitiesContinue.style.backgroundColor = '#2E2A24';
    btnActivitiesContinue.style.cursor = 'pointer';
    btnActivitiesContinue.style.opacity = '1';
    
    selectedActivities.forEach(act => {
        const card = document.createElement('div');
        card.className = 'selected-activity-item-card';
        card.innerHTML = `
            <div class="selected-act-info-wrap">
                <span class="selected-act-badge">${act.type}</span>
                <span class="selected-act-title">${act.name}</span>
            </div>
            <button class="btn-remove-selected-act" title="Remove activity">
                <i data-lucide="trash-2"></i>
            </button>
        `;
        
        card.querySelector('.btn-remove-selected-act').addEventListener('click', (e) => {
            e.stopPropagation();
            selectedActivities = selectedActivities.filter(a => a.name !== act.name);
            renderSelectedActivitiesGrid();
            renderSuggestedActivitiesList();
        });
        
        selectedActivitiesGrid.appendChild(card);
    });
    
    try {
        lucide.createIcons();
    } catch (e) {}
}

// Continue from Suggestions Screen -> transition to AI activities selection screen
if (btnSuggestionsContinue) {
    btnSuggestionsContinue.addEventListener('click', () => {
        if (!selectedSuggestion) return;
        
        const db = SUGGESTIONS_DB[selectedSuggestion];
        if (!db) return;
        
        if (selectedSuggestion === 'confidence') {
            selectedGoal = 'beyond';
        } else {
            selectedGoal = 'skills';
        }
        
        // Dynamically update text on activities screen
        if (activitiesScreenSubtitle) {
            activitiesScreenSubtitle.textContent = db.subtitle;
        }
        if (customActivityInput) {
            customActivityInput.placeholder = db.placeholder;
        }
        if (aiActivitiesHeadingText) {
            aiActivitiesHeadingText.textContent = db.heading;
        }
        
        // Reset state for activities screen
        selectedActivities = [];
        currentFilter = 'all';
        if (filterPills) {
            filterPills.forEach(p => p.classList.remove('active'));
            const allPill = Array.from(filterPills).find(p => p.getAttribute('data-filter') === 'all');
            if (allPill) allPill.classList.add('active');
        }
        if (customActivityInput) customActivityInput.value = '';
        if (btnClearCustomActivity) btnClearCustomActivity.style.display = 'none';
        
        // Pre-select some recommendations by default to match screenshot and make it look clean
        if (db.activities && db.activities.length >= 4) {
            selectedActivities.push(db.activities[1]); // Backend foundations / In-platform
            selectedActivities.push(db.activities[3]); // Learn with a senior / Mentoring
        }
        
        renderSuggestedActivitiesList();
        renderSelectedActivitiesGrid();
        
        // Transition views
        if (aiSuggestionsScreen) aiSuggestionsScreen.classList.remove('active');
        setTimeout(() => {
            if (aiActivitiesScreen) aiActivitiesScreen.classList.add('active');
        }, 150);
    });
}

// Back from AI suggestions screen to AI option selection screen
if (btnBackToAiStart) {
    btnBackToAiStart.addEventListener('click', () => {
        if (aiSuggestionsScreen) aiSuggestionsScreen.classList.remove('active');
        setTimeout(() => {
            if (aiGuideStartScreen) aiGuideStartScreen.classList.add('active');
            
            // Reset suggestion selections
            if (suggestionCards) {
                suggestionCards.forEach(c => {
                    c.classList.remove('selected');
                });
            }
            selectedSuggestion = null;
            if (btnSuggestionsContinue) {
                btnSuggestionsContinue.disabled = true;
                btnSuggestionsContinue.style.backgroundColor = '#A3A3A3';
                btnSuggestionsContinue.style.cursor = 'not-allowed';
            }
        }, 150);
    });
}

// Click selection for AI suggestion cards
if (suggestionCards) {
    suggestionCards.forEach(card => {
        card.addEventListener('click', () => {
            suggestionCards.forEach(c => {
                c.classList.remove('selected');
            });
            
            card.classList.add('selected');
            selectedSuggestion = card.getAttribute('data-suggestion');
            
            if (btnSuggestionsContinue) {
                btnSuggestionsContinue.disabled = false;
                btnSuggestionsContinue.style.backgroundColor = '#2E2A24';
                btnSuggestionsContinue.style.cursor = 'pointer';
            }
        });
    });
}

// Back from AI activities screen to AI suggestions screen
if (btnBackToSuggestions) {
    btnBackToSuggestions.addEventListener('click', () => {
        if (aiActivitiesScreen) aiActivitiesScreen.classList.remove('active');
        setTimeout(() => {
            if (aiSuggestionsScreen) aiSuggestionsScreen.classList.add('active');
        }, 150);
    });
}

// Filter pills click logic
if (filterPills) {
    filterPills.forEach(pill => {
        pill.addEventListener('click', () => {
            filterPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            currentFilter = pill.getAttribute('data-filter');
            renderSuggestedActivitiesList();
        });
    });
}

// Select all suggestions click logic
if (btnSelectAllSuggestions) {
    btnSelectAllSuggestions.addEventListener('click', () => {
        if (!selectedSuggestion) return;
        const db = SUGGESTIONS_DB[selectedSuggestion];
        if (!db) return;
        
        let list = db.activities;
        if (currentFilter !== 'all') {
            list = list.filter(a => a.type === currentFilter);
        }
        
        list.forEach(act => {
            if (!selectedActivities.some(a => a.name === act.name)) {
                selectedActivities.push(act);
            }
        });
        
        renderSelectedActivitiesGrid();
        renderSuggestedActivitiesList();
    });
}

// Add custom activity input logic
if (customActivityInput) {
    customActivityInput.addEventListener('input', (e) => {
        const val = e.target.value.trim();
        if (val.length > 0) {
            if (btnClearCustomActivity) btnClearCustomActivity.style.display = 'block';
        } else {
            if (btnClearCustomActivity) btnClearCustomActivity.style.display = 'none';
        }
    });
    
    customActivityInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const actName = customActivityInput.value.trim();
            if (actName.length > 0) {
                // Check if already selected
                if (!selectedActivities.some(a => a.name.toLowerCase() === actName.toLowerCase())) {
                    // Determine category type based on active filter
                    const activePill = document.querySelector('.activity-filter-pill.active');
                    let actType = 'Other';
                    if (activePill && activePill.getAttribute('data-filter') !== 'all') {
                        actType = activePill.getAttribute('data-filter');
                    }
                    
                    selectedActivities.push({
                        id: "custom-" + Date.now(),
                        name: actName,
                        type: actType,
                        desc: "User added activity",
                        milestones: [
                            { name: "Activity Milestones setup", date: "", weight: 100 }
                        ]
                    });
                    renderSelectedActivitiesGrid();
                    renderSuggestedActivitiesList();
                }
                customActivityInput.value = '';
                if (btnClearCustomActivity) btnClearCustomActivity.style.display = 'none';
            }
        }
    });
}

if (btnClearCustomActivity) {
    btnClearCustomActivity.addEventListener('click', () => {
        if (customActivityInput) {
            customActivityInput.value = '';
            customActivityInput.focus();
        }
        btnClearCustomActivity.style.display = 'none';
    });
}

// Continue from Activities Selection Screen -> populate form and navigate
if (btnActivitiesContinue) {
    btnActivitiesContinue.addEventListener('click', () => {
        if (selectedActivities.length === 0) return;
        
        // Reset savedSkills
        savedSkills = [];
        
        const db = SUGGESTIONS_DB[selectedSuggestion];
        
        if (selectedGoal === 'skills') {
            // Skill Growth Flow (Java or Presentation)
            const planTitleField = document.getElementById('plan-title-input');
            const planOutcomeField = document.getElementById('plan-outcome-input');
            
            if (selectedSuggestion === 'java') {
                if (planTitleField) planTitleField.value = 'Java Skill growth plan 2026';
                if (planOutcomeField) planOutcomeField.value = 'Strengthen Java fundamentals and improve role readiness';
            } else if (selectedSuggestion === 'presentation') {
                if (planTitleField) planTitleField.value = 'Presentation skills plan 2026';
                if (planOutcomeField) planOutcomeField.value = 'Communicate ideas more clearly in reviews and meetings';
            }
            
            // Populate each selected activity as a row in savedSkills
            selectedActivities.forEach(act => {
                const initialSkill = {
                    skill: db.title,
                    activity: act.name,
                    type: act.type === 'Certificates' ? 'Certifications' : (act.type === 'Workshops' ? 'Workshop' : 'Online Course'),
                    startDate: '2026-06-05',
                    endDate: '2026-09-30',
                    milestones: [...act.milestones],
                    isAiGenerated: true
                };
                savedSkills.push(initialSkill);
            });
            renderCollapsedList();
            
        } else if (selectedGoal === 'beyond') {
            // Personal Development Flow (Confidence in meetings)
            const planTitleField = document.getElementById('plan-title-input');
            const planOutcomeField = document.getElementById('plan-outcome-input');
            if (planTitleField) planTitleField.value = 'Confidence in meetings 2026';
            if (planOutcomeField) planOutcomeField.value = 'Participate more actively and speak with more confidence';
            
            const personalActivity = document.getElementById('personal-activity-input');
            const personalStart = document.getElementById('personal-start-date');
            const personalEnd = document.getElementById('personal-end-date');
            
            // Join activities text for personal development summary
            const actsSummary = selectedActivities.map(a => a.name).join(', ');
            if (personalActivity) personalActivity.value = actsSummary;
            if (personalStart) personalStart.value = '2026-06-05';
            if (personalEnd) personalEnd.value = '2026-09-05';
            
            personalSkillsTagged = ['Collaboration', 'Communication'];
            renderPersonalSkillPills();
            
            // Collect all milestones from selected activities
            personalMilestonesList = [];
            selectedActivities.forEach(act => {
                personalMilestonesList = personalMilestonesList.concat(act.milestones);
            });
            
            // Adjust weights so that they sum to 100%
            if (personalMilestonesList.length > 0) {
                const equalWeight = Math.round(100 / personalMilestonesList.length);
                personalMilestonesList.forEach((m, idx) => {
                    m.weight = idx === personalMilestonesList.length - 1 ? (100 - equalWeight * (personalMilestonesList.length - 1)) : equalWeight;
                });
            }
        }
        
        // Hide activities screen
        if (aiActivitiesScreen) aiActivitiesScreen.classList.remove('active');
        
        // Open form
        openPlanForm();
    });
}

// --- EXIT FORM AND RETURN TO SELECTION SCREEN ---
function closePlanForm() {
    if (createPlanScreen) createPlanScreen.classList.remove('active');
    setTimeout(() => {
        if (coachSidebar) coachSidebar.classList.remove('collapsed');
        if (mainCanvas) mainCanvas.classList.remove('expanded');
        if (selectionScreen) selectionScreen.classList.add('active');
        
        const headerCenter = document.querySelector('.header-center');
        if (headerCenter) headerCenter.style.display = 'flex';
        
        resetFormState();
    }, 150);
}

if (btnBackToGoals) btnBackToGoals.addEventListener('click', closePlanForm);
if (btnCancelPlan) btnCancelPlan.addEventListener('click', closePlanForm);

// --- SEARCH FILTER TABS & DROPDOWN (SKILLS FLOW) ---
if (filterTabs) {
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const filterVal = tab.getAttribute('data-filter');
            const categories = skillsDropdown ? skillsDropdown.querySelectorAll('.dropdown-category') : [];
            
            categories.forEach(cat => {
                if (filterVal === 'all' || cat.getAttribute('data-cat') === filterVal) {
                    cat.style.display = 'block';
                } else {
                    cat.style.display = 'none';
                }
            });
            
            if (skillsDropdown) skillsDropdown.classList.add('active');
        });
    });
}

if (skillsSearchInput) {
    skillsSearchInput.addEventListener('focus', () => {
        if (skillsDropdown) skillsDropdown.classList.add('active');
    });

    skillsSearchInput.addEventListener('input', (e) => {
        const val = e.target.value.toLowerCase().trim();
        const items = skillsDropdown ? skillsDropdown.querySelectorAll('.category-item') : [];
        
        if (val.length > 0) {
            if (clearSearchBtn) clearSearchBtn.style.display = 'block';
            items.forEach(item => {
                const text = item.textContent.toLowerCase();
                item.style.display = text.includes(val) ? 'block' : 'none';
            });
        } else {
            if (clearSearchBtn) clearSearchBtn.style.display = 'none';
            items.forEach(item => item.style.display = 'block');
        }
    });
}

if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
        if (skillsSearchInput) {
            skillsSearchInput.value = '';
            skillsSearchInput.focus();
        }
        clearSearchBtn.style.display = 'none';
        const items = skillsDropdown ? skillsDropdown.querySelectorAll('.category-item') : [];
        items.forEach(item => item.style.display = 'block');
    });
}

// Close dropdown clicking outside
document.addEventListener('click', (e) => {
    if (skillsSearchInput && skillsDropdown) {
        if (!skillsSearchInput.contains(e.target) && !skillsDropdown.contains(e.target) && !e.target.classList.contains('filter-tab')) {
            skillsDropdown.classList.remove('active');
        }
    }
});

// Select Skill from Skill Growth Dropdown
if (skillsDropdown) {
    skillsDropdown.querySelectorAll('.category-item').forEach(item => {
        item.addEventListener('click', () => {
            const skillName = item.getAttribute('data-skill');
            skillsDropdown.classList.remove('active');
            if (skillsSearchInput) skillsSearchInput.value = '';
            if (clearSearchBtn) clearSearchBtn.style.display = 'none';
            openSkillEditor(skillName);
        });
    });
}

// --- PERSONAL DEVELOPMENT CUSTOM SKILLS TAG PILLS ---
if (personalSkillsSearchInput) {
    personalSkillsSearchInput.addEventListener('input', (e) => {
        const val = e.target.value.trim();
        if (val.length > 0) {
            if (personalClearSearchBtn) personalClearSearchBtn.style.display = 'block';
        } else {
            if (personalClearSearchBtn) personalClearSearchBtn.style.display = 'none';
        }
    });
}

if (personalClearSearchBtn) {
    personalClearSearchBtn.addEventListener('click', () => {
        if (personalSkillsSearchInput) {
            personalSkillsSearchInput.value = '';
            personalSkillsSearchInput.focus();
        }
        personalClearSearchBtn.style.display = 'none';
    });
}

// Function to add entered text as a skill tag pill
function addCustomPersonalSkill() {
    if (!personalSkillsSearchInput) return;
    const skillName = personalSkillsSearchInput.value.trim();
    if (skillName.length > 0) {
        if (!personalSkillsTagged.includes(skillName)) {
            personalSkillsTagged.push(skillName);
            renderPersonalSkillPills();
        }
        personalSkillsSearchInput.value = '';
        if (personalClearSearchBtn) personalClearSearchBtn.style.display = 'none';
        personalSkillsSearchInput.focus();
    }
}

// Add on button click
if (btnPersonalAddSkill) btnPersonalAddSkill.addEventListener('click', addCustomPersonalSkill);

// Add on Enter keypress
if (personalSkillsSearchInput) {
    personalSkillsSearchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addCustomPersonalSkill();
        }
    });
}

function renderPersonalSkillPills() {
    if (!personalSkillsPills) return;
    personalSkillsPills.innerHTML = '';
    personalSkillsTagged.forEach(skill => {
        const pill = document.createElement('span');
        pill.className = 'skill-tag-pill';
        pill.innerHTML = `
            <span>${skill}</span>
            <button class="skill-tag-pill-remove" data-skill="${skill}" title="Remove tag">
                <i data-lucide="x"></i>
            </button>
        `;
        
        pill.querySelector('.skill-tag-pill-remove').addEventListener('click', (e) => {
            const skToRemove = e.currentTarget.getAttribute('data-skill');
            personalSkillsTagged = personalSkillsTagged.filter(s => s !== skToRemove);
            renderPersonalSkillPills();
        });
        
        personalSkillsPills.appendChild(pill);
    });
    try {
        lucide.createIcons();
    } catch (e) {}
}

// --- OPEN SKILL ACTIVE EDITOR CARD ---
function openSkillEditor(skillName, editIndex = null) {
    currentEditingSkill = skillName;
    
    // Clean milestones array
    milestonesList = [];
    
    if (skillName === '__personal_dev__') {
        if (activeSkillTitle) activeSkillTitle.textContent = "Activity Milestones & Details";
        if (actTitleInput) actTitleInput.value = personalActivityInput ? personalActivityInput.value.trim() : '';
        if (actTypeInput) actTypeInput.value = personalActivityType;
        if (actStartDateInput) actStartDateInput.value = personalStartDate ? personalStartDate.value : '';
        if (actEndDateInput) actEndDateInput.value = personalEndDate ? personalEndDate.value : '';
        
        if (personalMilestonesList.length > 0) {
            milestonesList = [...personalMilestonesList];
        } else {
            milestonesList = [
                { name: "Initial Research", date: "", weight: 50 },
                { name: "Implementation Checkpoint", date: "", weight: 50 }
            ];
        }
    } else if (skillName === '__perf_goal__') {
        if (activeSkillTitle) activeSkillTitle.textContent = "Activity Milestones & Details";
        if (actTitleInput) actTitleInput.value = perfActivityInput ? perfActivityInput.value.trim() : '';
        if (actTypeInput) actTypeInput.value = perfActivityType;
        if (actStartDateInput) actStartDateInput.value = perfStartDate ? perfStartDate.value : '';
        if (actEndDateInput) actEndDateInput.value = perfEndDate ? perfEndDate.value : '';
        
        if (perfMilestonesList.length > 0) {
            milestonesList = [...perfMilestonesList];
        } else {
            milestonesList = [
                { name: "Analysis & Metrics Setup", date: "", weight: 50 },
                { name: "Validation Review", date: "", weight: 50 }
            ];
        }
    } else {
        if (activeSkillTitle) activeSkillTitle.textContent = skillName;
        if (editIndex !== null && savedSkills[editIndex]) {
            // Edit mode
            const skillData = savedSkills[editIndex];
            if (actTitleInput) actTitleInput.value = skillData.activity;
            if (actTypeInput) actTypeInput.value = skillData.type;
            if (actStartDateInput) actStartDateInput.value = skillData.startDate;
            if (actEndDateInput) actEndDateInput.value = skillData.endDate;
            
            if (skillData.milestones && skillData.milestones.length > 0) {
                milestonesList = [...skillData.milestones];
            }
        } else {
            // Pre-populate with default mock data representing wireframe screenshots
            if (actTitleInput) actTitleInput.value = `Advanced ${skillName} principles certification`;
            if (actTypeInput) actTypeInput.value = "Certifications";
            if (actStartDateInput) actStartDateInput.value = "2026-05-23";
            if (actEndDateInput) actEndDateInput.value = "";
            
            milestonesList = [
                { name: "Core Syntax Mastery", date: "2024-06-15", weight: 40 },
                { name: "Syntax Application", date: "2024-07-20", weight: 40 },
                { name: "Final Build", date: "2024-08-30", weight: 20 }
            ];
        }
    }
    
    renderMilestones();
    calculateWeightage();
    
    // Show active activity box
    if (activeActivityBox) {
        activeActivityBox.style.display = 'flex';
        activeActivityBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    try {
        lucide.createIcons();
    } catch (e) {}
}

// --- OPEN EDITOR FROM PERSONAL DEV ACTIVITY ---
if (btnPersonalAddMilestones) {
    btnPersonalAddMilestones.addEventListener('click', () => {
        openSkillEditor('__personal_dev__');
    });
}

// --- OPEN EDITOR FROM PERFORMANCE GOAL ACTIVITY ---
if (btnPerfAddMilestones) {
    btnPerfAddMilestones.addEventListener('click', () => {
        openSkillEditor('__perf_goal__');
    });
}

// Listen to input changes on personal/performance activity to update state proactively
if (personalActivityInput) {
    personalActivityInput.addEventListener('input', () => {
        updateSubmitButtonState();
    });
}

if (perfActivityInput) {
    perfActivityInput.addEventListener('input', () => {
        updateSubmitButtonState();
    });
}

if (perfPlanTitleInput) {
    perfPlanTitleInput.addEventListener('input', () => {
        updateSubmitButtonState();
    });
}

// --- RENDER MILESTONES TABLE ---
function renderMilestones() {
    if (!milestonesRowsContainer) return;
    milestonesRowsContainer.innerHTML = '';
    
    milestonesList.forEach((milestone, index) => {
        const row = document.createElement('div');
        row.className = 'milestone-row';
        row.innerHTML = `
            <input type="text" class="form-text-input" value="${milestone.name}" data-idx="${index}" data-field="name">
            <input type="date" class="form-text-input date-picker" value="${milestone.date}" data-idx="${index}" data-field="date">
            <input type="number" class="form-text-input" value="${milestone.weight}" data-idx="${index}" data-field="weight" style="text-align: center;">
            <button class="btn-remove-milestone" data-idx="${index}">
                <i data-lucide="x"></i>
            </button>
        `;
        
        // Listeners for updates
        row.querySelectorAll('input').forEach(input => {
            input.addEventListener('input', (e) => {
                const idx = parseInt(e.target.getAttribute('data-idx'));
                const field = e.target.getAttribute('data-field');
                let val = e.target.value;
                if (field === 'weight') {
                    val = parseInt(val) || 0;
                }
                milestonesList[idx][field] = val;
                if (field === 'weight') {
                    calculateWeightage();
                }
            });
        });
        
        row.querySelector('.btn-remove-milestone').addEventListener('click', () => {
            milestonesList.splice(index, 1);
            renderMilestones();
            calculateWeightage();
        });
        
        milestonesRowsContainer.appendChild(row);
    });
    
    try {
        lucide.createIcons();
    } catch (e) {}
}

// Add new milestone row
if (btnAddMilestone) {
    btnAddMilestone.addEventListener('click', () => {
        milestonesList.push({ name: "New Milestone", date: "", weight: 0 });
        renderMilestones();
        calculateWeightage();
    });
}

// Calculate weightage total
function calculateWeightage() {
    if (!weightageTotalBadge) return;
    const total = milestonesList.reduce((sum, item) => sum + item.weight, 0);
    weightageTotalBadge.textContent = `Total: ${total}% / 100%`;
    
    if (total === 100) {
        weightageTotalBadge.style.background = '#DCFCE7';
        weightageTotalBadge.style.color = '#15803D';
        weightageTotalBadge.style.borderColor = 'rgba(21, 128, 61, 0.1)';
    } else {
        weightageTotalBadge.style.background = '#FEF9C3';
        weightageTotalBadge.style.color = '#854D0E';
        weightageTotalBadge.style.borderColor = 'rgba(133, 77, 14, 0.1)';
    }
}

// Delete Active Editing card box
if (btnDeleteActiveBox) {
    btnDeleteActiveBox.addEventListener('click', () => {
        if (activeActivityBox) activeActivityBox.style.display = 'none';
        currentEditingSkill = null;
    });
}

// --- SAVE & COLLAPSE ACTIVE ACTIVITY BOX ---
if (btnSaveActivity) {
    btnSaveActivity.addEventListener('click', () => {
        if (!currentEditingSkill) return;
        
        const titleVal = actTitleInput ? actTitleInput.value.trim() : '';
        const typeVal = actTypeInput ? actTypeInput.value : 'Certifications';
        const startVal = actStartDateInput ? actStartDateInput.value : '';
        const endVal = actEndDateInput ? actEndDateInput.value : '';
        
        if (currentEditingSkill === '__personal_dev__') {
            if (personalActivityInput) personalActivityInput.value = titleVal;
            personalActivityType = typeVal;
            if (personalStartDate) personalStartDate.value = startVal;
            if (personalEndDate) personalEndDate.value = endVal;
            personalMilestonesList = [...milestonesList];
        } else if (currentEditingSkill === '__perf_goal__') {
            if (perfActivityInput) perfActivityInput.value = titleVal;
            perfActivityType = typeVal;
            if (perfStartDate) perfStartDate.value = startVal;
            if (perfEndDate) perfEndDate.value = endVal;
            perfMilestonesList = [...milestonesList];
        } else {
            // Skill Growth flow saving
            const existingIdx = savedSkills.findIndex(s => s.skill === currentEditingSkill);
            const wasAi = existingIdx !== -1 ? !!savedSkills[existingIdx].isAiGenerated : false;
            const skillData = {
                skill: currentEditingSkill,
                activity: titleVal || 'Core learning',
                type: typeVal,
                startDate: startVal || '2026-05-23',
                endDate: endVal || '2026-12-31',
                milestones: [...milestonesList],
                isAiGenerated: wasAi
            };
            
            if (existingIdx !== -1) {
                savedSkills[existingIdx] = skillData;
            } else {
                savedSkills.push(skillData);
            }
            
            renderCollapsedList();
        }
        
        // Hide Editor
        if (activeActivityBox) activeActivityBox.style.display = 'none';
        currentEditingSkill = null;
        
        updateSubmitButtonState();
    });
}

// --- RENDER COLLAPSED SUMMARY CARD (SKILL GROWTH ONLY) ---
function renderCollapsedList() {
    if (!collapsedSkillsContainer) return;
    collapsedSkillsContainer.innerHTML = '';
    
    if (savedSkills.length === 0) {
        if (collapsedListSection) collapsedListSection.style.display = 'none';
        return;
    }
    
    // Group activities by skill
    const skillsMap = {};
    savedSkills.forEach((item, index) => {
        if (!skillsMap[item.skill]) {
            skillsMap[item.skill] = [];
        }
        skillsMap[item.skill].push({ ...item, origIndex: index });
    });
    
    Object.keys(skillsMap).forEach(skillName => {
        const skillGroup = skillsMap[skillName];
        
        const hasAi = skillGroup.some(act => act.isAiGenerated);
        const card = document.createElement('div');
        card.className = `collapsed-skill-card ${hasAi ? 'has-ai' : ''}`;
        
        let activityRowsHtml = '';
        skillGroup.forEach(act => {
            const dateStr = act.endDate ? new Date(act.endDate).toLocaleDateString('en-US') : '12/31/2026';
            
            let milestonesHtml = '';
            if (act.milestones && act.milestones.length > 0) {
                if (act.isAiGenerated) {
                    milestonesHtml = `
                        <div class="collapsed-milestones-list" style="margin-top: 10px; padding: 10px 12px; background: rgba(245, 158, 11, 0.02); border: 1px dashed rgba(242, 196, 41, 0.25); border-radius: 10px; display: flex; flex-direction: column; gap: 6px; width: 100%;">
                            <div style="font-size: 10.5px; font-weight: 800; color: #78350F; letter-spacing: 0.5px; text-transform: uppercase; margin-bottom: 2px; display: flex; align-items: center; gap: 4px;">
                                <i data-lucide="sparkles" style="width: 11px; height: 11px; color: #EAB308;"></i>
                                AI-Generated Milestones
                            </div>
                            ${act.milestones.map(m => {
                                const mDate = m.date ? new Date(m.date).toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'}) : 'No due date';
                                return `
                                    <div class="collapsed-milestone-item" style="display: flex; justify-content: space-between; align-items: center; font-size: 12px; color: var(--text-secondary); width: 100%;">
                                        <span style="display: flex; align-items: center; gap: 6px; font-weight: 500; color: var(--text-primary);">
                                            <span style="width: 5px; height: 5px; background-color: #EAB308; border-radius: 50%; display: inline-block;"></span>
                                            ${m.name}
                                        </span>
                                        <span style="font-size: 11px; color: var(--text-muted); font-weight: 700; white-space: nowrap; margin-left: 12px;">
                                            ${mDate} &bull; ${m.weight}%
                                        </span>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    `;
                } else {
                    milestonesHtml = `
                        <div class="collapsed-milestones-list" style="margin-top: 10px; padding: 10px 12px; background: rgba(100, 116, 139, 0.02); border: 1px solid var(--border); border-radius: 10px; display: flex; flex-direction: column; gap: 6px; width: 100%;">
                            <div style="font-size: 10.5px; font-weight: 800; color: var(--text-secondary); letter-spacing: 0.5px; text-transform: uppercase; margin-bottom: 2px; display: flex; align-items: center; gap: 4px;">
                                <i data-lucide="milestone" style="width: 11px; height: 11px; color: var(--text-secondary);"></i>
                                Milestones
                            </div>
                            ${act.milestones.map(m => {
                                const mDate = m.date ? new Date(m.date).toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'}) : 'No due date';
                                return `
                                    <div class="collapsed-milestone-item" style="display: flex; justify-content: space-between; align-items: center; font-size: 12px; color: var(--text-secondary); width: 100%;">
                                        <span style="display: flex; align-items: center; gap: 6px; font-weight: 500; color: var(--text-primary);">
                                            <span style="width: 5px; height: 5px; background-color: var(--text-secondary); border-radius: 50%; display: inline-block;"></span>
                                            ${m.name}
                                        </span>
                                        <span style="font-size: 11px; color: var(--text-muted); font-weight: 700; white-space: nowrap; margin-left: 12px;">
                                            ${mDate} &bull; ${m.weight}%
                                        </span>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    `;
                }
            }

            activityRowsHtml += `
                <div class="collapsed-activity-item">
                    <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                        <div class="act-summary-info">
                            <strong class="act-summary-title">${act.type}: ${act.activity}</strong>
                            <span class="act-summary-dates">End Date: ${dateStr}</span>
                        </div>
                        <div class="collapsed-actions-group">
                            <button class="btn-collapsed-action add-act" data-skill="${skillName}" title="Add activity">
                                <i data-lucide="plus"></i>
                            </button>
                            <button class="btn-collapsed-action edit-act" data-idx="${act.origIndex}" title="Edit activity">
                                <i data-lucide="edit-3"></i>
                            </button>
                            <button class="btn-collapsed-action delete delete-act" data-idx="${act.origIndex}" title="Delete activity">
                                <i data-lucide="trash-2"></i>
                            </button>
                        </div>
                    </div>
                    ${milestonesHtml}
                </div>
            `;
        });
        
        card.innerHTML = `
            <h3 class="collapsed-skill-title">${skillName}</h3>
            <div class="collapsed-activity-rows ${hasAi ? 'ai-horizontal' : ''}">
                ${activityRowsHtml}
            </div>
        `;
        
        card.querySelectorAll('.edit-act').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = parseInt(btn.getAttribute('data-idx'));
                openSkillEditor(savedSkills[idx].skill, idx);
            });
        });
        
        card.querySelectorAll('.delete-act').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = parseInt(btn.getAttribute('data-idx'));
                savedSkills.splice(idx, 1);
                renderCollapsedList();
                updateSubmitButtonState();
            });
        });
        
        card.querySelectorAll('.add-act').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const sk = btn.getAttribute('data-skill');
                openSkillEditor(sk);
            });
        });
        
        collapsedSkillsContainer.appendChild(card);
    });
    
    if (collapsedListSection) collapsedListSection.style.display = 'block';
    try {
        lucide.createIcons();
    } catch (e) {}
}

// --- VISIBILITY SWITCH TRIGGER ---
if (allVisibilityBtns) {
    allVisibilityBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const container = e.currentTarget.closest('.visibility-switch-container');
            const containerBtns = container ? container.querySelectorAll('.visibility-btn') : [];
            containerBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedVisibility = btn.getAttribute('data-vis');
        });
    });
}

// Enable/Disable Submit Button based on current selected flow state
function updateSubmitButtonState() {
    if (!btnSubmitPlan) return;
    if (selectedGoal === 'skills') {
        if (savedSkills.length > 0) {
            btnSubmitPlan.disabled = false;
            btnSubmitPlan.style.opacity = '1';
            btnSubmitPlan.style.cursor = 'pointer';
        } else {
            btnSubmitPlan.disabled = true;
            btnSubmitPlan.style.opacity = '0.5';
            btnSubmitPlan.style.cursor = 'not-allowed';
        }
    } else if (selectedGoal === 'beyond') {
        const val = personalActivityInput ? personalActivityInput.value.trim() : '';
        if (val !== '') {
            btnSubmitPlan.disabled = false;
            btnSubmitPlan.style.opacity = '1';
            btnSubmitPlan.style.cursor = 'pointer';
        } else {
            btnSubmitPlan.disabled = true;
            btnSubmitPlan.style.opacity = '0.5';
            btnSubmitPlan.style.cursor = 'not-allowed';
        }
    } else if (selectedGoal === 'performance') {
        const titleVal = perfPlanTitleInput ? perfPlanTitleInput.value.trim() : '';
        const actVal = perfActivityInput ? perfActivityInput.value.trim() : '';
        if (titleVal !== '' && actVal !== '') {
            btnSubmitPlan.disabled = false;
            btnSubmitPlan.style.opacity = '1';
            btnSubmitPlan.style.cursor = 'pointer';
        } else {
            btnSubmitPlan.disabled = true;
            btnSubmitPlan.style.opacity = '0.5';
            btnSubmitPlan.style.cursor = 'not-allowed';
        }
    }
}

// --- SUBMIT PLAN FORM ---
if (btnSubmitPlan) {
    btnSubmitPlan.addEventListener('click', () => {
        let titleVal = '';
        let newPlan = null;
        if (selectedGoal === 'skills') {
            const basicTitle = document.getElementById('plan-title-input');
            const basicOutcome = document.getElementById('plan-outcome-input');
            titleVal = basicTitle ? basicTitle.value.trim() : 'My Skill Plan';
            const outcomeVal = basicOutcome ? basicOutcome.value.trim() : 'Strengthen Java fundamentals and improve role readiness';
            
            const acts = savedSkills.map(s => ({
                skill: s.skill,
                name: s.activity,
                type: s.type,
                startDate: s.startDate,
                endDate: s.endDate,
                milestones: s.milestones.map(m => ({
                    name: m.name,
                    date: m.date,
                    weight: m.weight,
                    completed: false
                }))
            }));
            
            newPlan = {
                title: titleVal,
                type: "Skill Growth",
                outcome: outcomeVal,
                createdBy: "Perform Admin",
                createdFor: "Sarah", // Sarah is the profile name on entomo header
                status: "Active",
                progress: "0%",
                visibility: selectedVisibility,
                activities: acts
            };
        } else if (selectedGoal === 'beyond') {
            const basicTitle = document.getElementById('plan-title-input');
            const basicOutcome = document.getElementById('plan-outcome-input');
            titleVal = basicTitle ? basicTitle.value.trim() : 'My Personal Dev Plan';
            const outcomeVal = basicOutcome ? basicOutcome.value.trim() : 'Participate more actively and speak with more confidence';
            
            const actName = personalActivityInput ? personalActivityInput.value.trim() : 'Personal Activity';
            
            newPlan = {
                title: titleVal,
                type: "Personal",
                outcome: outcomeVal,
                createdBy: "Perform Admin",
                createdFor: "Sarah",
                status: "Active",
                progress: "0%",
                visibility: selectedVisibility,
                activities: [
                    {
                        name: actName,
                        type: personalActivityType || "Certifications",
                        startDate: personalStartDate ? personalStartDate.value : "",
                        endDate: personalEndDate ? personalEndDate.value : "",
                        milestones: personalMilestonesList.map(m => ({
                            name: m.name,
                            date: m.date,
                            weight: m.weight,
                            completed: false
                        }))
                    }
                ]
            };
        } else if (selectedGoal === 'performance') {
            titleVal = perfPlanTitleInput ? perfPlanTitleInput.value.trim() : 'My Performance Goal Plan';
            const actName = perfActivityInput ? perfActivityInput.value.trim() : 'Performance Activity';
            const outcomeVal = perfGoalSelect && perfGoalSelect.selectedIndex >= 0 ? perfGoalSelect.options[perfGoalSelect.selectedIndex].text : 'Complete advanced system architecture course';
            
            newPlan = {
                title: titleVal,
                type: "Performance",
                outcome: outcomeVal,
                createdBy: "Perform Admin",
                createdFor: "Sarah",
                status: "Active",
                progress: "0%",
                visibility: selectedVisibility,
                activities: [
                    {
                        name: actName,
                        type: perfActivityType || "Certifications",
                        startDate: perfStartDate ? perfStartDate.value : "",
                        endDate: perfEndDate ? perfEndDate.value : "",
                        milestones: perfMilestonesList.map(m => ({
                            name: m.name,
                            date: m.date,
                            weight: m.weight,
                            completed: false
                        }))
                    }
                ]
            };
        }
        
        if (newPlan) {
            allPlans.push(newPlan);
        }
        
        resetFormState();
        switchTab('my-plans');
    });
}

// --- RESET STATES ---
function resetFormState() {
    savedSkills = [];
    milestonesList = [];
    currentEditingSkill = null;
    personalSkillsTagged = [];
    personalMilestonesList = [];
    personalActivityType = 'Certifications';
    perfMilestonesList = [];
    perfActivityType = 'Certifications';
    selectedAiOption = null;
    selectedSuggestion = null;
    selectedActivities = [];
    currentFilter = 'all';
    
    const basicTitle = document.getElementById('plan-title-input');
    const basicOutcome = document.getElementById('plan-outcome-input');
    if (basicTitle) basicTitle.value = 'My Idp 2026';
    if (basicOutcome) basicOutcome.value = 'Become a Senior Backend Engineer';
    
    if (personalActivityInput) personalActivityInput.value = '';
    if (personalStartDate) personalStartDate.value = '';
    if (personalEndDate) personalEndDate.value = '';
    if (personalSkillsPills) personalSkillsPills.innerHTML = '';
    
    if (perfProgramSelect) perfProgramSelect.selectedIndex = 0;
    if (perfGoalSelect) perfGoalSelect.selectedIndex = 0;
    if (perfPlanTitleInput) perfPlanTitleInput.value = 'My Performance Goal Plan';
    if (perfActivityInput) perfActivityInput.value = '';
    if (perfStartDate) perfStartDate.value = '';
    if (perfEndDate) perfEndDate.value = '';
    
    if (activeActivityBox) activeActivityBox.style.display = 'none';
    if (collapsedListSection) collapsedListSection.style.display = 'none';
    
    if (aiSuggestionsScreen) aiSuggestionsScreen.classList.remove('active');
    if (aiActivitiesScreen) aiActivitiesScreen.classList.remove('active');
    
    if (customActivityInput) {
        customActivityInput.value = '';
    }
    if (btnClearCustomActivity) {
        btnClearCustomActivity.style.display = 'none';
    }
    
    if (aiSuggestedList) aiSuggestedList.innerHTML = '';
    if (selectedActivitiesGrid) selectedActivitiesGrid.innerHTML = '';
    if (selectedActivitiesCount) selectedActivitiesCount.textContent = '0 Activities added';
    if (activitiesSelectedText) activitiesSelectedText.textContent = '0 activities selected';
    
    document.querySelectorAll('.ai-option-card').forEach(c => {
        c.classList.remove('selected');
        c.style.removeProperty('border-color');
        c.style.removeProperty('box-shadow');
        const circle = c.querySelector('.ai-radio-circle');
        if (circle) {
            circle.style.removeProperty('border-color');
        }
    });
    
    if (suggestionCards) {
        suggestionCards.forEach(c => {
            c.classList.remove('selected');
        });
    }
    
    if (btnAiOptContinue) {
        btnAiOptContinue.disabled = true;
        btnAiOptContinue.style.backgroundColor = '#A3A3A3';
        btnAiOptContinue.style.cursor = 'not-allowed';
    }
    
    if (btnSuggestionsContinue) {
        btnSuggestionsContinue.disabled = true;
        btnSuggestionsContinue.style.backgroundColor = '#A3A3A3';
        btnSuggestionsContinue.style.cursor = 'not-allowed';
    }
    
    if (btnActivitiesContinue) {
        btnActivitiesContinue.disabled = true;
        btnActivitiesContinue.style.backgroundColor = '#A3A3A3';
        btnActivitiesContinue.style.cursor = 'not-allowed';
        btnActivitiesContinue.style.opacity = '0.5';
    }
    
    if (filterPills) {
        filterPills.forEach(p => p.classList.remove('active'));
        const allPill = Array.from(filterPills).find(p => p.getAttribute('data-filter') === 'all');
        if (allPill) allPill.classList.add('active');
    }
    
    if (goalCards) {
        goalCards.forEach(c => c.classList.remove('selected'));
    }
    if (btnContinue) {
        btnContinue.disabled = true;
        btnContinue.classList.remove('active');
    }
}

// --- MY DEVELOPMENT PLANS DASHBOARD RENDERING & NAV ---
function renderMyPlansDashboard(filterText = "") {
    // 1. Calculate Metrics Counts
    const plansCount = allPlans.length;
    
    const uniqueSkills = new Set();
    const uniqueModes = new Set();
    let totalActivities = 0;
    
    allPlans.forEach(plan => {
        totalActivities += plan.activities.length;
        plan.activities.forEach(act => {
            if (act.skill) {
                uniqueSkills.add(act.skill);
            }
            if (act.type) {
                uniqueModes.add(act.type);
            }
        });
    });
    
    const mPlans = document.getElementById('metric-plans-count');
    const mSkills = document.getElementById('metric-skills-count');
    const mModes = document.getElementById('metric-modes-count');
    const mActivities = document.getElementById('metric-activities-count');
    
    if (mPlans) mPlans.textContent = plansCount;
    if (mSkills) mSkills.textContent = uniqueSkills.size || (plansCount > 0 ? 1 : 0);
    if (mModes) mModes.textContent = uniqueModes.size || (plansCount > 0 ? 1 : 0);
    if (mActivities) mActivities.textContent = totalActivities;
    
    // 2. Render Plans Table
    if (!plansTableBody) return;
    plansTableBody.innerHTML = "";
    
    const filteredPlans = allPlans.filter(plan => 
        plan.title.toLowerCase().includes(filterText.toLowerCase())
    );
    
    if (filteredPlans.length === 0) {
        plansTableBody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align: center; color: var(--text-muted); padding: 32px 0; font-size: 13.5px;">
                    No plans found matching your search.
                </td>
            </tr>
        `;
        return;
    }
    
    filteredPlans.forEach((plan, planIdx) => {
        const detailId = `plan-detail-${planIdx}`;
        const statusClass = plan.status.toLowerCase() === 'pending' ? 'status-pill pending' : 'status-pill active';
        
        const trMain = document.createElement('tr');
        trMain.className = 'main-row';
        trMain.innerHTML = `
            <td class="plan-title-cell">
                <div>${plan.title}</div>
                <div style="display: flex; gap: 12px; align-items: center; margin-top: 8px;">
                    <div class="view-activities-trigger" data-target="${detailId}">
                        <i data-lucide="chevron-right"></i>
                        <span>View Activities</span>
                    </div>
                    <span style="color: var(--text-muted); font-size: 11px;">&bull;</span>
                    <div class="track-progress-trigger" data-idx="${planIdx}" style="display: flex; align-items: center; gap: 4px; font-size: 11.5px; font-weight: 800; color: var(--accent-green); cursor: pointer; transition: opacity 0.15s; user-select: none;">
                        <i data-lucide="check-circle" style="width: 12px; height: 12px; stroke-width: 2.5px;"></i>
                        <span>Track Progress</span>
                    </div>
                </div>
            </td>
            <td style="font-weight: 500; color: var(--text-secondary);">${plan.type}</td>
            <td style="font-weight: 700; color: var(--text-primary);">${plan.activities.length}</td>
            <td style="font-weight: 700; color: var(--text-primary);">${plan.progress}</td>
            <td style="color: var(--text-secondary);">${plan.createdBy}</td>
            <td style="color: var(--text-secondary);">${plan.createdFor}</td>
            <td>
                <span class="${statusClass}">${plan.status}</span>
            </td>
        `;
        
        const trDetail = document.createElement('tr');
        trDetail.className = 'activities-expanded-row';
        trDetail.style.display = 'none';
        
        let nestedCardsHtml = "";
        plan.activities.forEach(act => {
            let milestonesListHtml = "";
            if (act.milestones && act.milestones.length > 0) {
                milestonesListHtml = `
                    <div style="margin-top: 10px; display: flex; flex-direction: column; gap: 4px; border-top: 1px dashed var(--border); padding-top: 8px;">
                        <span style="font-size: 10px; font-weight: 800; color: var(--text-secondary); text-transform: uppercase;">Milestones:</span>
                        ${act.milestones.map(m => `
                            <div style="display: flex; justify-content: space-between; font-size: 11px; color: var(--text-secondary);">
                                <span>• ${m.name}</span>
                                <span style="font-weight: 700;">${m.weight}%</span>
                            </div>
                        `).join('')}
                    </div>
                `;
            }
            
            nestedCardsHtml += `
                <div class="dashboard-nested-act-card">
                    <span class="dashboard-nested-act-badge">${act.type}</span>
                    <h4 style="margin-top: 6px;">${act.name}</h4>
                    <div class="dashboard-nested-act-meta">
                        <span>Start: ${act.startDate || '2026-06-05'}</span>
                        <span>&bull;</span>
                        <span>End: ${act.endDate || '2026-09-30'}</span>
                    </div>
                    ${milestonesListHtml}
                </div>
            `;
        });
        
        trDetail.innerHTML = `
            <td colspan="7">
                <div class="expanded-activities-container" id="${detailId}">
                    <div class="dashboard-nested-activities-list">
                        ${nestedCardsHtml}
                    </div>
                </div>
            </td>
        `;
        
        plansTableBody.appendChild(trMain);
        plansTableBody.appendChild(trDetail);
    });
    
    try {
        lucide.createIcons();
    } catch (e) {}
    
    // Expand/Collapse View Activities Handler
    document.querySelectorAll('.view-activities-trigger').forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            const targetId = trigger.getAttribute('data-target');
            const container = document.getElementById(targetId);
            const row = container.closest('.activities-expanded-row');
            
            if (container.classList.contains('open')) {
                container.classList.remove('open');
                trigger.classList.remove('open');
                setTimeout(() => {
                    row.style.display = 'none';
                }, 300);
            } else {
                row.style.display = 'table-row';
                row.offsetHeight; // force reflow
                container.classList.add('open');
                trigger.classList.add('open');
            }
        });
    });

    // Track Progress Handler
    document.querySelectorAll('.track-progress-trigger').forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            const planIdx = parseInt(trigger.getAttribute('data-idx'));
            openTrackProgressView(planIdx);
        });
    });
}

function switchTab(tab) {
    // Remove active class from both tab buttons first
    if (tabIdp) tabIdp.classList.remove('active');
    if (tabMyPlans) tabMyPlans.classList.remove('active');
    
    // Hide track progress screen in any tab switch
    const trackPlanScreen = document.getElementById('track-plan-screen');
    if (trackPlanScreen) trackPlanScreen.classList.remove('active');
    
    // Always restore the header tab switcher when switching tabs
    const headerCenter = document.querySelector('.header-center');
    if (headerCenter) headerCenter.style.display = 'flex';
    
    if (tab === 'idp') {
        if (tabIdp) tabIdp.classList.add('active');
        
        // Hide plans dashboard
        if (myPlansScreen) myPlansScreen.classList.remove('active');
        
        // Restore coach sidebar and working canvas for selection page
        if (coachSidebar) coachSidebar.classList.remove('collapsed');
        if (mainCanvas) mainCanvas.classList.remove('expanded');
        if (selectionScreen) selectionScreen.classList.add('active');
        
        resetFormState();
    } else if (tab === 'my-plans') {
        if (tabMyPlans) tabMyPlans.classList.add('active');
        
        // Collapse sidebar and expand canvas for dashboard
        if (coachSidebar) coachSidebar.classList.add('collapsed');
        if (mainCanvas) mainCanvas.classList.add('expanded');
        
        // Hide all IDP-related canvas views
        if (selectionScreen) selectionScreen.classList.remove('active');
        if (aiGuideStartScreen) aiGuideStartScreen.classList.remove('active');
        if (aiSuggestionsScreen) aiSuggestionsScreen.classList.remove('active');
        if (aiActivitiesScreen) aiActivitiesScreen.classList.remove('active');
        if (createPlanScreen) createPlanScreen.classList.remove('active');
        
        // Render and show plans screen
        setTimeout(() => {
            if (myPlansScreen) myPlansScreen.classList.add('active');
            renderMyPlansDashboard();
        }, 150);
    }
}

// Bind navigation events
if (tabIdp) {
    tabIdp.addEventListener('click', () => switchTab('idp'));
}
if (tabMyPlans) {
    tabMyPlans.addEventListener('click', () => switchTab('my-plans'));
}

// Search input event
if (plansDashboardSearch) {
    plansDashboardSearch.addEventListener('input', (e) => {
        renderMyPlansDashboard(e.target.value.trim());
    });
}

// --- MILESTONE TRACKING VIEW LOGIC ---
let currentTrackingPlanIdx = null;

function calculatePlanProgress(plan) {
    if (!plan.activities || plan.activities.length === 0) return 0;
    
    let totalProgress = 0;
    plan.activities.forEach(act => {
        if (!act.milestones || act.milestones.length === 0) {
            totalProgress += 100;
            return;
        }
        
        let actProgress = 0;
        act.milestones.forEach(m => {
            if (m.completed) {
                actProgress += m.weight;
            }
        });
        totalProgress += actProgress;
    });
    
    return Math.round(totalProgress / plan.activities.length);
}

function calculateGamifiedStats(progress) {
    const xp = progress * 10;
    let rank = 'Novice';
    let rankClass = 'rank-novice';
    if (progress >= 100) {
        rank = 'Grandmaster 🏆';
        rankClass = 'rank-grandmaster';
    } else if (progress >= 80) {
        rank = 'Elite';
        rankClass = 'rank-elite';
    } else if (progress >= 50) {
        rank = 'Specialist';
        rankClass = 'rank-specialist';
    } else if (progress >= 20) {
        rank = 'Apprentice';
        rankClass = 'rank-apprentice';
    }
    return { xp, rank, rankClass };
}

function renderTrackActivities(plan) {
    const listContainer = document.getElementById('track-activities-list');
    if (!listContainer) return;
    listContainer.innerHTML = '';
    
    plan.activities.forEach((act, actIdx) => {
        // Calculate initial activity progress
        let actProgress = 0;
        if (act.milestones && act.milestones.length > 0) {
            act.milestones.forEach(m => {
                if (m.completed) actProgress += m.weight;
            });
        } else {
            actProgress = 100; // Complete if no milestones
        }
        
        const block = document.createElement('div');
        block.className = 'roadmap-activity-block';
        
        let pathHtml = '';
        if (act.milestones && act.milestones.length > 0) {
            let foundNextActive = false;
            
            act.milestones.forEach((m, mIdx) => {
                const isCompleted = !!m.completed;
                let nodeStateClass = 'locked';
                
                if (isCompleted) {
                    nodeStateClass = 'completed';
                } else if (!foundNextActive) {
                    nodeStateClass = 'active-next';
                    foundNextActive = true;
                }
                
                const mDateStr = m.date ? new Date(m.date).toLocaleDateString('en-US', {month: 'short', day: 'numeric'}) : 'No date';
                
                // Construct Node + Line connector if not the last item
                const lineHtml = mIdx < act.milestones.length - 1 
                    ? `<div class="roadmap-line ${isCompleted && act.milestones[mIdx+1].completed ? 'completed' : (isCompleted ? 'dashed' : '')}"></div>` 
                    : '';
                
                pathHtml += `
                    <div class="roadmap-checkpoint">
                        <div class="roadmap-node ${nodeStateClass}" data-act-idx="${actIdx}" data-m-idx="${mIdx}">
                            <span class="roadmap-node-index">${mIdx + 1}</span>
                            <i data-lucide="check" class="roadmap-node-check-icon" style="display: ${isCompleted ? 'block' : 'none'};"></i>
                            
                            <!-- Floating label above -->
                            <div class="node-label-above">${m.name}</div>
                            
                            <!-- Floating label below -->
                            <div class="node-label-below">
                                <span>Due: ${mDateStr}</span>
                                <span class="node-weight-badge">${m.weight}% weight</span>
                            </div>
                        </div>
                        ${lineHtml}
                    </div>
                `;
            });
        } else {
            pathHtml = `<div style="font-size: 13.5px; color: var(--text-secondary); padding: 12px 0;">No milestones created. Activity is fully active.</div>`;
        }
        
        const actStartStr = act.startDate ? new Date(act.startDate).toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'}) : 'Jun 5, 2026';
        const actEndStr = act.endDate ? new Date(act.endDate).toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'}) : 'Sep 30, 2026';
        
        block.innerHTML = `
            <div class="roadmap-activity-header">
                <div>
                    <span class="roadmap-activity-badge">${act.type || 'Certification'}</span>
                    <h3 class="roadmap-activity-title">${act.name}</h3>
                    <div class="roadmap-activity-dates">
                        <span>Start: ${actStartStr}</span>
                        <span>&bull;</span>
                        <span>End: ${actEndStr}</span>
                    </div>
                </div>
                <div class="roadmap-activity-progress-info">
                    <div class="roadmap-activity-progress-lbl">Activity Progress</div>
                    <div id="act-progress-percent-${actIdx}" class="roadmap-activity-progress-val">${actProgress}%</div>
                </div>
            </div>
            
            <!-- Horizontal Pathway -->
            <div class="roadmap-path-container">
                ${pathHtml}
            </div>
        `;
        
        listContainer.appendChild(block);
    });
    
    try {
        lucide.createIcons();
    } catch (e) {}
    
    // Bind click handlers to checkpoint nodes
    listContainer.querySelectorAll('.roadmap-node').forEach(node => {
        node.addEventListener('click', (e) => {
            const actIdx = parseInt(node.getAttribute('data-act-idx'));
            const mIdx = parseInt(node.getAttribute('data-m-idx'));
            toggleMilestoneComplete(actIdx, mIdx);
        });
    });
}

function toggleMilestoneComplete(actIdx, mIdx) {
    if (currentTrackingPlanIdx === null) return;
    const plan = allPlans[currentTrackingPlanIdx];
    const act = plan.activities[actIdx];
    const m = act.milestones[mIdx];
    
    m.completed = !m.completed;
    
    // Re-calculate progress & stats
    const progressVal = calculatePlanProgress(plan);
    plan.progress = `${progressVal}%`;
    
    const stats = calculateGamifiedStats(progressVal);
    
    // Update overall Progress HUD values
    const hudRank = document.getElementById('hud-level-rank');
    const hudXp = document.getElementById('hud-xp-points');
    const pPercent = document.getElementById('track-plan-progress-percent');
    const pBar = document.getElementById('track-plan-progress-bar');
    
    if (hudRank) {
        hudRank.textContent = stats.rank;
        hudRank.className = `hud-rank-badge ${stats.rankClass}`;
    }
    if (hudXp) hudXp.textContent = stats.xp;
    if (pPercent) pPercent.textContent = `${progressVal}%`;
    if (pBar) pBar.style.width = `${progressVal}%`;
    
    // Re-render roadmaps to adjust unlock states (.completed, .active-next, .locked) dynamically
    renderTrackActivities(plan);
    
    // Update dashboard metrics and plans list
    renderMyPlansDashboard();
}

function openTrackProgressView(planIdx) {
    currentTrackingPlanIdx = planIdx;
    const plan = allPlans[planIdx];
    if (!plan) return;
    
    // Left Sidebar Metadata
    const pType = document.getElementById('track-plan-type');
    const pTitle = document.getElementById('track-plan-title');
    const pOutcome = document.getElementById('track-plan-outcome');
    const pStatus = document.getElementById('track-plan-status');
    const pCreatedBy = document.getElementById('track-plan-created-by');
    const pCreatedFor = document.getElementById('track-plan-created-for');
    const pVisibility = document.getElementById('track-plan-visibility');
    const pDateRange = document.getElementById('track-plan-date-range');
    const sidebarActsList = document.getElementById('track-sidebar-activities-list');
    
    if (pType) pType.textContent = plan.type || 'Skill Growth';
    if (pTitle) pTitle.textContent = plan.title || 'My Plan';
    if (pOutcome) pOutcome.textContent = plan.outcome || 'Become a Senior Backend Engineer';
    
    if (pStatus) {
        pStatus.textContent = plan.status || 'Active';
        pStatus.className = (plan.status || 'active').toLowerCase() === 'pending' ? 'status-pill pending' : 'status-pill active';
    }
    
    if (pCreatedBy) pCreatedBy.textContent = plan.createdBy || 'Perform Admin';
    if (pCreatedFor) pCreatedFor.textContent = plan.createdFor || 'Sarah';
    
    // Visibility Text (Fallback matching state selection)
    let visibilityText = 'Visible to: Only Me';
    const activeVisBtn = document.querySelector('.visibility-switch-container .visibility-btn.active');
    const currentVis = activeVisBtn ? activeVisBtn.getAttribute('data-vis') : 'me';
    if (currentVis === 'manager') visibilityText = 'Visible to: My Manager';
    else if (currentVis === 'mentor') visibilityText = 'Visible to: My Mentor';
    if (pVisibility) pVisibility.textContent = visibilityText;
    
    // Duration Date Range (determine from activities if available)
    let minDate = null;
    let maxDate = null;
    if (plan.activities && plan.activities.length > 0) {
        plan.activities.forEach(act => {
            if (act.startDate) {
                const d = new Date(act.startDate);
                if (!minDate || d < minDate) minDate = d;
            }
            if (act.endDate) {
                const d = new Date(act.endDate);
                if (!maxDate || d > maxDate) maxDate = d;
            }
        });
    }
    
    let dateStr = 'Duration: Jun 2026 - Dec 2026';
    if (minDate && maxDate) {
        const fmt = { month: 'short', year: 'numeric' };
        dateStr = `Duration: ${minDate.toLocaleDateString('en-US', fmt)} - ${maxDate.toLocaleDateString('en-US', fmt)}`;
    }
    if (pDateRange) pDateRange.textContent = dateStr;
    
    // Left Sidebar Activities Checklist
    if (sidebarActsList) {
        sidebarActsList.innerHTML = '';
        plan.activities.forEach(act => {
            const row = document.createElement('div');
            row.className = 'sidebar-act-checkbox-row';
            row.innerHTML = `
                <span class="sidebar-act-indicator"></span>
                <span>${act.name}</span>
            `;
            sidebarActsList.appendChild(row);
        });
    }
    
    // Overall Stats HUD calculation
    const progressVal = calculatePlanProgress(plan);
    plan.progress = `${progressVal}%`;
    
    const stats = calculateGamifiedStats(progressVal);
    
    const hudRank = document.getElementById('hud-level-rank');
    const hudXp = document.getElementById('hud-xp-points');
    const pPercent = document.getElementById('track-plan-progress-percent');
    const pBar = document.getElementById('track-plan-progress-bar');
    
    if (hudRank) {
        hudRank.textContent = stats.rank;
        hudRank.className = `hud-rank-badge ${stats.rankClass}`;
    }
    if (hudXp) hudXp.textContent = stats.xp;
    if (pPercent) pPercent.textContent = `${progressVal}%`;
    if (pBar) pBar.style.width = `${progressVal}%`;
    
    // Render Roadmaps
    renderTrackActivities(plan);
    
    // Transition views
    if (myPlansScreen) myPlansScreen.classList.remove('active');
    
    const trackPlanScreen = document.getElementById('track-plan-screen');
    if (trackPlanScreen) {
        setTimeout(() => {
            trackPlanScreen.classList.add('active');
        }, 150);
    }
}

// Bind back navigation event
const btnTrackBack = document.getElementById('btn-track-back-to-dashboard');
if (btnTrackBack) {
    btnTrackBack.addEventListener('click', () => {
        const trackPlanScreen = document.getElementById('track-plan-screen');
        if (trackPlanScreen) trackPlanScreen.classList.remove('active');
        
        setTimeout(() => {
            if (myPlansScreen) myPlansScreen.classList.add('active');
            renderMyPlansDashboard();
        }, 150);
    });
}
