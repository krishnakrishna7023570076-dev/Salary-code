// Employee Salary Data
let employees = [
    {
        empId: 101,
        name: "Rahul",
        basicSalary: 30000,
        bonus: 870,
        overtime: 1000,
        loanDeduction: 1000,
        otherDeduction: 500
    },
    {
        empId: 102,
        name: "Priya",
        basicSalary: 35000,
        bonus: 320,
        overtime: 1000,
        loanDeduction: 0,
        otherDeduction: 300
    },
    {
        empId: 103,
        name: "Aman",
        basicSalary: 40000,
        bonus: 450,
        overtime: 1000,
        loanDeduction: 900,
        otherDeduction: 400
    },
    {
        empId: 104,
        name: "Shallu",
        basicSalary: 20000,
        bonus: 800,
        overtime: 1000,
        loanDeduction: 345,
        otherDeduction: 50
    },
    {
        empId: 105,
        name: "Aman",
        basicSalary: 40000,
        bonus: 0,
        overtime: 1000,
        loanDeduction: 200,
        otherDeduction: 40
    }
];

// Salary Calculation Function
function calculateSalary(emp){
    let hra = emp.basicSalary * 0.20;
    let da = emp.basicSalary * 0.10;
    let ta = emp.basicSalary * 0.05;

    let grossSalary = emp.basicSalary + hra + da + ta + emp.bonus + emp.overtime;

    let pf = emp.basicSalary * 0.12;
    let esi = emp.basicSalary * 0.02;
    let tds = grossSalary * 0.10;

    let totalDeduction = pf + esi + tds + emp.loanDeduction + emp.otherDeduction;
    let netSalary = grossSalary - totalDeduction;

    return {
        empId: emp.empId,
        name: emp.name,
        grossSalary,
        totalDeduction,
        netSalary
    };
}

// Sabhi employees ki salary calculate karke print karein
console.log("--- Employee Salary & Deduction Report ---");
employees.forEach(emp => {
    let result = calculateSalary(emp);
    console.log(`ID: ${result.empId} | Name: ${result.name}`);
    console.log(`  -> Gross Salary   : ₹${result.grossSalary}`);
    console.log(`  -> Total Deduction: ₹${result.totalDeduction}`);
    console.log(`  -> Net Salary     : ₹${result.netSalary}`);
    console.log('---------------------------------------------');
});
