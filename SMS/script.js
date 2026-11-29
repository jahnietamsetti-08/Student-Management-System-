// =====================================================
// STUDENT DATA
// =====================================================

const student = {

    name: "Etamsetti Jahni",

    rollNo: "22515000048",

    course: "B.Tech CSE (Data Science)",

    year: "2nd Year",

    attended: 168,

    totalClasses: 200,

    marks: [

        {
            subject: "Data Structures",
            score: 85,
            grade: "A"
        },

        {
            subject: "Database Systems",
            score: 78,
            grade: "B+"
        },

        {
            subject: "Operating Systems",
            score: 91,
            grade: "A+"
        },

        {
            subject: "Mathematics",
            score: 72,
            grade: "B"
        },

        {
            subject: "Web Technologies",
            score: 88,
            grade: "A"
        }

    ]

};


// =====================================================
// WAIT UNTIL HTML IS READY
// =====================================================

document.addEventListener("DOMContentLoaded", function () {


    // =================================================
    // DASHBOARD DATA
    // =================================================

    document.getElementById("welcomeName").textContent =
        student.name.split(" ")[1] || student.name;

    document.getElementById("topName").textContent =
        student.name;

    document.getElementById("course").textContent =
        student.course;

    document.getElementById("year").textContent =
        student.year;

    document.getElementById("rollNo").textContent =
        student.rollNo;


    // =================================================
    // ATTENDANCE
    // =================================================

    const attendance =
        Math.round(
            (student.attended / student.totalClasses) * 100
        );


    document.getElementById("attendancePercent").textContent =
        attendance + "%";

    document.getElementById("attended").textContent =
        student.attended;

    document.getElementById("totalClasses").textContent =
        student.totalClasses;


    const attendanceStatus =
        document.getElementById("attendanceStatus");


    if (attendance >= 75) {

        attendanceStatus.textContent =
            "✅ Good - above 75%";

        attendanceStatus.style.color =
            "#16a34a";

    } else {

        attendanceStatus.textContent =
            "⚠️ Low - below 75%";

        attendanceStatus.style.color =
            "#dc2626";

    }


    // =================================================
    // DASHBOARD MARKS
    // =================================================

    const dashboardMarks =
        document.getElementById("dashboardMarks");


    student.marks.forEach(function (item) {

        dashboardMarks.innerHTML += `

            <tr>

                <td>
                    ${item.subject}
                </td>

                <td>
                    ${item.score}/100
                </td>

                <td>
                    <span class="grade">
                        ${item.grade}
                    </span>
                </td>

            </tr>

        `;

    });


    // =================================================
    // MARKS PAGE
    // =================================================

    const totalSubjects =
        student.marks.length;


    let totalMarks = 0;

    let highestMarks = 0;


    student.marks.forEach(function (item) {

        totalMarks += item.score;


        if (item.score > highestMarks) {

            highestMarks = item.score;

        }

    });


    const average =
        totalMarks / totalSubjects;


    document.getElementById("totalSubjects").textContent =
        totalSubjects;

    document.getElementById("averageMarks").textContent =
        average.toFixed(1);

    document.getElementById("highestMarks").textContent =
        highestMarks;


    let performance = "Needs Improvement";


    if (average >= 90) {

        performance = "Excellent";

    } else if (average >= 80) {

        performance = "Good";

    } else if (average >= 70) {

        performance = "Average";

    }


    document.getElementById("performance").textContent =
        performance;


    // =================================================
    // MARKS TABLE
    // =================================================

    const marksTable =
        document.getElementById("marksTable");


    student.marks.forEach(function (item) {

        let performanceText = "";


        if (item.score >= 90) {

            performanceText = "Excellent";

        } else if (item.score >= 80) {

            performanceText = "Good";

        } else if (item.score >= 70) {

            performanceText = "Average";

        } else {

            performanceText = "Needs Improvement";

        }


        marksTable.innerHTML += `

            <tr>

                <td>
                    <strong>
                        ${item.subject}
                    </strong>
                </td>

                <td>
                    ${item.score}/100
                </td>

                <td>
                    <span class="grade">
                        ${item.grade}
                    </span>
                </td>

                <td>
                    ${performanceText}
                </td>

            </tr>

        `;

    });


    // =================================================
    // PAGE ELEMENTS
    // =================================================

    const pages = {

        dashboard:
            document.getElementById("dashboardPage"),

        profile:
            document.getElementById("profilePage"),

        marks:
            document.getElementById("marksPage"),

        attendance:
            document.getElementById("attendancePage"),

        timetable:
            document.getElementById("timetablePage"),

        syllabus:
            document.getElementById("syllabusPage"),

        faculty:
            document.getElementById("facultyPage"),

        library:
            document.getElementById("libraryPage")

    };


    const pageTitle =
        document.getElementById("pageTitle");


    const menuLinks =
        document.querySelectorAll(".menu-link");


    // =================================================
    // SHOW PAGE FUNCTION
    // =================================================

    function showPage(pageName) {


        // Hide every page

        Object.values(pages).forEach(function (page) {

            page.classList.remove("active");

        });


        // Show selected page

        if (pages[pageName]) {

            pages[pageName].classList.add("active");

        }


        // Remove active from all sidebar links

        menuLinks.forEach(function (link) {

            link.classList.remove("active");

        });


        // Add active to clicked link

        menuLinks.forEach(function (link) {

            if (link.dataset.page === pageName) {

                link.classList.add("active");

            }

        });


        // Change title

        const titles = {

            dashboard: "Dashboard",

            profile: "Student Profile",

            marks: "Marks",

            attendance: "Attendance",

            timetable: "Timetable",

            syllabus: "Syllabus",

            faculty: "Faculty",

            library: "Library"

        };


        pageTitle.textContent =
            titles[pageName] || "Dashboard";


        // Scroll to top

        window.scrollTo(0, 0);

    }


    // =================================================
    // SIDEBAR CLICK
    // =================================================

    menuLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            event.preventDefault();

            const pageName =
                link.dataset.page;

            showPage(pageName);

        });

    });


    // =================================================
    // QUICK ACTION CLICK
    // =================================================

    const quickCards =
        document.querySelectorAll(".go-page");


    quickCards.forEach(function (card) {

        card.addEventListener("click", function () {

            const pageName =
                card.dataset.page;

            showPage(pageName);

        });

    });


    // =================================================
    // MOBILE MENU
    // =================================================

    document.getElementById("menuToggle")
        .addEventListener("click", function () {

            document
                .getElementById("sidebar")
                .classList.toggle("open");

        });


    // =================================================
    // LOGOUT
    // =================================================

    document.getElementById("logoutBtn")
        .addEventListener("click", function () {

            const answer =
                confirm(
                    "Are you sure you want to logout?"
                );


            if (answer) {

                alert(
                    "You have been logged out."
                );

            }

        });


    // =================================================
    // FINAL TEST
    // =================================================

    console.log(
        "Student Management System loaded successfully!"
    );

});    