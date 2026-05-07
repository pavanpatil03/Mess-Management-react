package com.mess.manager.settings;

import com.mess.manager.settings.dto.SettingsRequest;
import com.mess.manager.settings.dto.SettingsResponse;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class SettingsService {

    private static final long DEFAULT_SETTINGS_ID = 1L;
    private final MessSettingsRepository settingsRepository;

    public SettingsService(MessSettingsRepository settingsRepository) {
        this.settingsRepository = settingsRepository;
    }

    public SettingsResponse getSettings() {
        MessSettings settings = settingsRepository.findById(DEFAULT_SETTINGS_ID)
                .orElseGet(this::buildDefaultSettings);
        return toResponse(settings);
    }

    @Transactional
    public SettingsResponse updateSettings(SettingsRequest request) {
        MessSettings settings = settingsRepository.findById(DEFAULT_SETTINGS_ID)
                .orElseGet(this::buildDefaultSettings);

        settings.setMessName(request.messName().trim());
        settings.setMealPrice(request.mealPrice());
        settings.setAutoExpiryDays(request.autoExpiryDays());
        settings.setSupportPhone(request.supportPhone().trim());

        return toResponse(settingsRepository.save(settings));
    }

    private MessSettings buildDefaultSettings() {
        MessSettings settings = new MessSettings();
        settings.setId(DEFAULT_SETTINGS_ID);
        settings.setMessName("My Mess Manager");
        settings.setMealPrice(120.0);
        settings.setAutoExpiryDays(30);
        settings.setSupportPhone("9876543210");
        return settings;
    }

    private SettingsResponse toResponse(MessSettings settings) {
        return new SettingsResponse(
                settings.getMessName(),
                settings.getMealPrice(),
                settings.getAutoExpiryDays(),
                settings.getSupportPhone()
        );
    }
}
