package tn.esprit.leave.dto;

import com.fasterxml.jackson.annotation.JsonInclude;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class BalanceDetailDto {

    private long allocated;
    private long used;
    private long remaining;

    public BalanceDetailDto() {}

    public BalanceDetailDto(long allocated, long used, long remaining) {
        this.allocated = allocated;
        this.used = used;
        this.remaining = remaining;
    }

    public long getAllocated() {
        return allocated;
    }

    public void setAllocated(long allocated) {
        this.allocated = allocated;
    }

    public long getUsed() {
        return used;
    }

    public void setUsed(long used) {
        this.used = used;
    }

    public long getRemaining() {
        return remaining;
    }

    public void setRemaining(long remaining) {
        this.remaining = remaining;
    }
}
