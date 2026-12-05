const datasource = [
  {
    title: "Core Modules",
    bgcolor: "#b3d9ff",
    data: [
      { code: "C346", name: "Mobile App Dev", credits: 4, grade: "A", year: "Year 2", semester: "Sem 1" },
      { code: "C304", name: "Web Applications", credits: 4, grade: "B+", year: "Year 2", semester: "Sem 1" },
    ],
  },
  {
    title: "General / Electives",
    bgcolor: "#c2f0c2",
    data: [
      { code: "G107", name: "Communication Skills", credits: 2, grade: "B", year: "Year 1", semester: "Sem 2" },
    ],
  },
];

const getGradePoints = (grade) => {
  if (grade === "A") {
    return 4.0;
  } else if (grade === "B+") {
    return 3.5;
  } else if (grade === "B") {
    return 3.0;
  } else if (grade === "C+") {
    return 2.5;
  } else if (grade === "C") {
    return 2.0;
  } else if (grade === "D+") {
    return 1.5;
  } else if (grade === "D") {
    return 1.0;
  } else {
    return 0.0;
  }
};

export { datasource, getGradePoints };