package com.proteccio.leavemanagement.dto;

public class EmployeeDashboardResponse {

    private long totalLeaves;
    private long approvedLeaves;
    private long pendingLeaves;
    private long rejectedLeaves;

    public EmployeeDashboardResponse() {
    }

    public EmployeeDashboardResponse(long totalLeaves,
                                     long approvedLeaves,
                                     long pendingLeaves,
                                     long rejectedLeaves) {
        this.totalLeaves = totalLeaves;
        this.approvedLeaves = approvedLeaves;
        this.pendingLeaves = pendingLeaves;
        this.rejectedLeaves = rejectedLeaves;
    }

    public long getTotalLeaves() {
        return totalLeaves;
    }

    public void setTotalLeaves(long totalLeaves) {
        this.totalLeaves = totalLeaves;
    }

    public long getApprovedLeaves() {
        return approvedLeaves;
    }

    public void setApprovedLeaves(long approvedLeaves) {
        this.approvedLeaves = approvedLeaves;
    }

    public long getPendingLeaves() {
        return pendingLeaves;
    }

    public void setPendingLeaves(long pendingLeaves) {
        this.pendingLeaves = pendingLeaves;
    }

    public long getRejectedLeaves() {
        return rejectedLeaves;
    }

    public void setRejectedLeaves(long rejectedLeaves) {
        this.rejectedLeaves = rejectedLeaves;
    }
}