// Stored section values (saved on tasks in the DB and used for filtering) - do not rename these.
export default ["Modeling", "Detailing", "Rework", "Erection", "QC Modeling", "QC detailing", "QC erection", "QA Activity", "Team review" , "Closed"]

// Display names shown in the UI. The stored value stays "QC ..." so existing tasks keep working.
export const sectionLabels = {
  "QC Modeling": "QA Modeling",
  "QC detailing": "QA Detailing",
  "QC erection": "QA Erection",
}

export const getSectionLabel = (section) => sectionLabels[section] || section
