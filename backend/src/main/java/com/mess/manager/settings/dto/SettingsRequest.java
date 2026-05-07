package com.mess.manager.settings.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

public record SettingsRequest(
        @NotBlank String messName,
        @NotNull @Min(1) Double mealPrice,
        @NotNull @Min(1) Integer autoExpiryDays,
        @NotBlank @Pattern(regexp = "^[0-9]{10}$", message = "Support phone must be 10 digits") String supportPhone
) {
}
