# Arabic Translations Needed for New Features

## Quick Reference for Translation

This document provides the English text that needs to be translated to Arabic for the new Panic Mode and Journal features.

---

## 1. Navigation Keys

**File**: `navigation.json`

```json
{
  "navigation": {
    "panic": "Panic",
    "breathing": "Breathe", 
    "grounding": "Ground",
    "journal": "Journal"
  }
}
```

**Arabic suggestions**:
- panic: "الذعر" or "طوارئ"
- breathing: "التنفس"
- grounding: "التأريض" or "الثبات"
- journal: "اليومية" or "المذكرات"

---

## 2. Panic Page

**File**: `pages.json`

### Section: panic.title & subtitle
```
Title: "Panic Mode"
Subtitle: "You're safe. Let's get through this together."
```

### Section: panic.actions
```
startBreathing: "Start Guided Breathing"
callEmergency: "Call Emergency Contact"
setContact: "Set Emergency Contact"
imOk: "I'm Feeling Better"
```

### Section: panic.grounding
```
title: "Quick Grounding"
instruction: "Name these things around you:"
five: "things you can see"
four: "things you can touch"
three: "things you can hear"
two: "things you can smell"
one: "thing you can taste"
```

### Section: panic.reassurance
```
title: "Remember"
safe: "You are safe right now"
temporary: "This feeling is temporary and will pass"
control: "You have control and can get through this"
```

### Section: panic.contactDialog
```
title: "Set Emergency Contact"
placeholder: "Phone number"
cancel: "Cancel"
save: "Save"
```

### Section: panic.okConfirmation
```
"Great! Remember to practice these techniques regularly."
```

---

## 3. Journal Page

**File**: `pages.json`

### Section: journal.title & subtitle
```
title: "Thought Journal"
subtitle: "Label and reframe anxious thoughts"
```

### Section: journal.newEntry
```
title: "New Entry"
thoughtLabel: "What's the anxious thought?"
thoughtPlaceholder: "Write down the thought that's bothering you..."
patternLabel: "What pattern does this follow?"
reframeLabel: "How can you reframe this thought?"
reframePlaceholder: "Write a more balanced perspective..."
save: "Save Entry"
```

### Section: journal.patterns
```
catastrophizing:
  name: "Catastrophizing"
  description: "Expecting the worst possible outcome"

mindReading:
  name: "Mind Reading"
  description: "Assuming you know what others think"

allOrNothing:
  name: "All-or-Nothing"
  description: "Seeing things in black and white"
```

**Arabic cognitive distortion terms**:
- Catastrophizing: "التهويل" or "التفكير الكارثي"
- Mind Reading: "قراءة الأفكار" or "التخمين"
- All-or-Nothing: "الكل أو لا شيء" or "التفكير الثنائي"

### Section: journal.entries
```
title: "Your Entries"
export: "Export"
empty: "No entries yet. Start by writing down an anxious thought."
thought: "Thought"
reframe: "Reframe"
delete: "Delete entry"
confirmDelete: "Are you sure you want to delete this entry?"
```

### Section: journal.education
```
title: "Why This Works"
description: "Cognitive restructuring helps you identify and challenge unhelpful thought patterns."
benefits: [
  "Reduces emotional intensity of anxious thoughts",
  "Builds awareness of thinking patterns",
  "Develops more balanced perspectives"
]
```

---

## 4. Meta Tags (SEO)

**File**: `meta.json`

### panic
```json
{
  "panic": {
    "title": "Panic Mode - Immediate Anxiety Relief",
    "description": "Emergency anxiety relief tools. Quick access to breathing exercises, grounding techniques, and emergency contacts for panic attacks."
  }
}
```

### journal
```json
{
  "journal": {
    "title": "Thought Journal - Cognitive Restructuring Tool",
    "description": "Label and reframe anxious thoughts. Evidence-based cognitive restructuring tool for identifying and challenging unhelpful thinking patterns."
  }
}
```

---

## Translation Workflow

### For each Arabic locale:

1. **Standard Arabic** (`ar/`)
2. **Saudi** (`ar-SA/`)
3. **Egyptian** (`ar-EG/`)
4. **Levantine/Syrian** (`ar-SY/`)
5. **Moroccan** (`ar-MA/`)

### Files to update per locale:
- `navigation.json` - Add 4 keys
- `pages.json` - Add panic and journal sections
- `meta.json` - Add panic and journal meta

---

## Example: Complete pages.json Addition

Add this to the end of each `pages.json` file (before the closing `}`):

```json
  "panic": {
    "title": "[TRANSLATE: Panic Mode]",
    "subtitle": "[TRANSLATE: You're safe. Let's get through this together.]",
    "actions": {
      "startBreathing": "[TRANSLATE: Start Guided Breathing]",
      "callEmergency": "[TRANSLATE: Call Emergency Contact]",
      "setContact": "[TRANSLATE: Set Emergency Contact]",
      "imOk": "[TRANSLATE: I'm Feeling Better]"
    },
    "grounding": {
      "title": "[TRANSLATE: Quick Grounding]",
      "instruction": "[TRANSLATE: Name these things around you:]",
      "five": "[TRANSLATE: things you can see]",
      "four": "[TRANSLATE: things you can touch]",
      "three": "[TRANSLATE: things you can hear]",
      "two": "[TRANSLATE: things you can smell]",
      "one": "[TRANSLATE: thing you can taste]"
    },
    "reassurance": {
      "title": "[TRANSLATE: Remember]",
      "safe": "[TRANSLATE: You are safe right now]",
      "temporary": "[TRANSLATE: This feeling is temporary and will pass]",
      "control": "[TRANSLATE: You have control and can get through this]"
    },
    "contactDialog": {
      "title": "[TRANSLATE: Set Emergency Contact]",
      "placeholder": "[TRANSLATE: Phone number]",
      "cancel": "[TRANSLATE: Cancel]",
      "save": "[TRANSLATE: Save]"
    },
    "okConfirmation": "[TRANSLATE: Great! Remember to practice these techniques regularly.]"
  },

  "journal": {
    "title": "[TRANSLATE: Thought Journal]",
    "subtitle": "[TRANSLATE: Label and reframe anxious thoughts]",
    "newEntry": {
      "title": "[TRANSLATE: New Entry]",
      "thoughtLabel": "[TRANSLATE: What's the anxious thought?]",
      "thoughtPlaceholder": "[TRANSLATE: Write down the thought that's bothering you...]",
      "patternLabel": "[TRANSLATE: What pattern does this follow?]",
      "reframeLabel": "[TRANSLATE: How can you reframe this thought?]",
      "reframePlaceholder": "[TRANSLATE: Write a more balanced perspective...]",
      "save": "[TRANSLATE: Save Entry]"
    },
    "patterns": {
      "catastrophizing": {
        "name": "[TRANSLATE: Catastrophizing]",
        "description": "[TRANSLATE: Expecting the worst possible outcome]"
      },
      "mindReading": {
        "name": "[TRANSLATE: Mind Reading]",
        "description": "[TRANSLATE: Assuming you know what others think]"
      },
      "allOrNothing": {
        "name": "[TRANSLATE: All-or-Nothing]",
        "description": "[TRANSLATE: Seeing things in black and white]"
      }
    },
    "entries": {
      "title": "[TRANSLATE: Your Entries]",
      "export": "[TRANSLATE: Export]",
      "empty": "[TRANSLATE: No entries yet. Start by writing down an anxious thought.]",
      "thought": "[TRANSLATE: Thought]",
      "reframe": "[TRANSLATE: Reframe]",
      "delete": "[TRANSLATE: Delete entry]",
      "confirmDelete": "[TRANSLATE: Are you sure you want to delete this entry?]"
    },
    "education": {
      "title": "[TRANSLATE: Why This Works]",
      "description": "[TRANSLATE: Cognitive restructuring helps you identify and challenge unhelpful thought patterns.]",
      "benefits": [
        "[TRANSLATE: Reduces emotional intensity of anxious thoughts]",
        "[TRANSLATE: Builds awareness of thinking patterns]",
        "[TRANSLATE: Develops more balanced perspectives]"
      ]
    }
  }
```

---

## Notes for Translators

### Context
- **Panic Mode**: Emergency page for acute anxiety/panic attacks
- **Journal**: Cognitive behavioral therapy (CBT) tool for thought restructuring

### Tone
- Panic page: Calm, reassuring, direct
- Journal page: Educational, supportive, non-judgmental

### Cultural Considerations
- Emergency contact feature may need cultural adaptation
- Cognitive distortion terms should use established Arabic psychology terminology
- Consider dialectal differences for each locale

### Technical Terms
- "Grounding" (5-4-3-2-1 technique): Well-known anxiety technique
- "Cognitive restructuring": CBT term, may have established Arabic translation
- "Reframe": Psychological term meaning to view differently

---

## Quick Copy-Paste Template

For rapid translation, use this structure:

```json
// navigation.json - ADD these 4 keys
"panic": "",
"breathing": "",
"grounding": "",
"journal": ""

// pages.json - ADD entire panic section (see above)
// pages.json - ADD entire journal section (see above)

// meta.json - ADD these 2 sections
"panic": {
  "title": "",
  "description": ""
},
"journal": {
  "title": "",
  "description": ""
}
```

---

**Translation Priority**:
1. **High**: Standard Arabic (`ar/`) - Used as fallback
2. **High**: Saudi (`ar-SA/`) - Large user base
3. **Medium**: Egyptian (`ar-EG/`) - Dialectal variant
4. **Medium**: Levantine (`ar-SY/`) - Dialectal variant
5. **Low**: Moroccan (`ar-MA/`) - Dialectal variant

---

**Estimated Translation Time**: 1-2 hours per locale (with native speaker)

**Total Keys to Translate**: ~45 keys × 5 locales = ~225 translations
