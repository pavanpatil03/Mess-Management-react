package com.mess.manager.settings.dto;

public record SettingsResponse(
        String messName,
        Double mealPrice,
        Integer autoExpiryDays,
        String supportPhone
) {
}
