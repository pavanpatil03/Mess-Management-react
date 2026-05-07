package com.mess.manager.member.dto;

import java.time.LocalDate;

public record MemberResponse(
        Long id,
        String name,
        String contactNo,
        LocalDate joiningDate,
        LocalDate expiryDate,
        boolean isPresentToday,
        LocalDate lastAttendanceDate
) {
}
