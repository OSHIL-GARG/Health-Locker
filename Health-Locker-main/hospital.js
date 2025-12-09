document.addEventListener('DOMContentLoaded', function() {
    const reportList = document.getElementById('report-list');
    const approvalList = document.getElementById('approval-list');

    // Example data fetching function
    function fetchData() {
        // Replace with actual data fetching logic, e.g., API call
        const newReports = [
            { date: '2024-07-30', link: 'report3.pdf' },
            { date: '2024-07-28', link: 'report4.pdf' }
        ];

        const newApprovals = [
            { patient: 'Alice Johnson', date: '2024-08-02', time: '9:00 AM' },
            { patient: 'Bob Williams', date: '2024-08-03', time: '11:00 AM' }
        ];

        updateReports(newReports);
        updateApprovals(newApprovals);
    }

    function updateReports(reports) {
        reports.forEach(report => {
            const reportItem = document.createElement('div');
            reportItem.className = 'report-item';
            reportItem.innerHTML = `
                <p>Date: ${report.date}</p>
                <a href="${report.link}" target="_blank">View Report</a>
            `;
            reportList.appendChild(reportItem);
        });
    }

    function updateApprovals(approvals) {
        approvals.forEach(approval => {
            const approvalItem = document.createElement('div');
            approvalItem.className = 'approval-item';
            approvalItem.innerHTML = `
                <p>Patient: ${approval.patient}</p>
                <p>Date: ${approval.date}</p>
                <p>Time: ${approval.time}</p>
                <button>Approve</button>
            `;
            approvalList.appendChild(approvalItem);
        });
    }

    // Simulate data fetch on page load
    fetchData();
});
