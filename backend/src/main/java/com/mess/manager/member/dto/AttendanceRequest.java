package com.mess.manager.member.dto;

import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

public record AttendanceRequest(
        @NotNull LocalDate date,
        @NotNull Boolean isPresentToday
) {
}
