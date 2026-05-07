package com.mess.manager.member.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import java.time.LocalDate;

public record CreateMemberRequest(
        @NotBlank String name,
        @NotBlank @Pattern(regexp = "^[0-9]{10}$", message = "Contact number must be 10 digits") String contactNo,
        @NotNull LocalDate joiningDate,
        @NotNull LocalDate expiryDate
) {
}
