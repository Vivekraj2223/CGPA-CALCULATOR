const totalSemesters = document.getElementById("totalSemesters");
const semesterInputs = document.getElementById("semesterInputs");

// Populate Dropdown (1-8)

for (let i = 1; i <= 8; i++) {

    let option = document.createElement("option");

    option.value = i;
    option.textContent = i;

    totalSemesters.appendChild(option);
}


// Generate SGPA Inputs

totalSemesters.addEventListener("change", function () {

    let count = parseInt(this.value);

    semesterInputs.innerHTML = "";

    for (let i = 1; i <= count; i++) {

        let input = document.createElement("input");

        input.type = "number";
        input.step = "0.01";
        input.min = "0";
        input.max = "10";

        input.className = "sgpa";

        input.placeholder =
            `Semester ${i} SGPA (Leave blank if not completed)`;

        semesterInputs.appendChild(input);
    }
});


// ======================
// CALCULATE CGPA
// ======================

function calculateCGPA() {

    let sgpas =
        document.querySelectorAll(".sgpa");

    let sum = 0;
    let completed = 0;

    sgpas.forEach(input => {

        let value =
            parseFloat(input.value);

        if (!isNaN(value)) {

            sum += value;
            completed++;
        }
    });

    if (completed === 0) {

        alert(
            "Please enter at least one SGPA"
        );

        return;
    }

    let cgpa =
        sum / completed;

    document.getElementById(
        "cgpaResult"
    ).innerHTML =

        `CGPA: ${cgpa.toFixed(2)}`;
}



// ======================
// TARGET CGPA PLANNER
// ======================

function calculateRequiredSGPA() {

    let target =
        parseFloat(
            document.getElementById(
                "targetCGPA"
            ).value
        );

    let remaining =
        parseInt(
            document.getElementById(
                "remainingSemesters"
            ).value
        );

    if (
        isNaN(target) ||
        isNaN(remaining)
    ) {

        alert(
            "Please enter Target CGPA and Remaining Semesters"
        );

        return;
    }

    let sgpas =
        document.querySelectorAll(".sgpa");

    let sum = 0;
    let completed = 0;

    sgpas.forEach(input => {

        let value =
            parseFloat(input.value);

        if (!isNaN(value)) {

            sum += value;
            completed++;
        }
    });


    // ======================
    // INDEPENDENT MODE
    // ======================

    if (completed === 0) {

        if (target > 10) {

            document.getElementById(
                "requiredResult"
            ).innerHTML =

                `❌ CGPA cannot be greater than 10.`;

            return;
        }

        document.getElementById(
            "requiredResult"
        ).innerHTML =

            `You need an average SGPA of <b>${target.toFixed(2)}</b> in the remaining <b>${remaining}</b> semester(s) to achieve a final CGPA of <b>${target.toFixed(2)}</b>.`;

        return;
    }


    // ======================
    // DEPENDENT MODE
    // ======================

    let currentCGPA =
        sum / completed;

    let total =
        completed + remaining;

    let currentPoints =
        currentCGPA * completed;

    let targetPoints =
        target * total;

    let requiredSGPA =
        (targetPoints - currentPoints)
        / remaining;


    if (requiredSGPA > 10) {

        document.getElementById(
            "requiredResult"
        ).innerHTML =

            `❌ Target CGPA of <b>${target.toFixed(2)}</b> cannot be achieved.<br><br>
            Required average SGPA would be <b>${requiredSGPA.toFixed(2)}</b>.`;

    }

    else if (requiredSGPA <= 0) {

        document.getElementById(
            "requiredResult"
        ).innerHTML =

            `🎉 You have already achieved your target CGPA.`;

    }

    else {

        document.getElementById(
            "requiredResult"
        ).innerHTML =

            `You need an average SGPA of <b>${requiredSGPA.toFixed(2)}</b> in the remaining <b>${remaining}</b> semester(s) to achieve a final CGPA of <b>${target.toFixed(2)}</b>.`;
    }
}