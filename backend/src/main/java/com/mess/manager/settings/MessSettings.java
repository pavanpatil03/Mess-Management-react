package com.mess.manager.settings;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "mess_settings")
public class MessSettings {

    @Id
    private Long id;

    private String messName;
    private Double mealPrice;
    private Integer autoExpiryDays;
    private String supportPhone;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getMessName() {
        return messName;
    }

    public void setMessName(String messName) {
        this.messName = messName;
    }

    public Double getMealPrice() {
        return mealPrice;
    }

    public void setMealPrice(Double mealPrice) {
        this.mealPrice = mealPrice;
    }

    public Integer getAutoExpiryDays() {
        return autoExpiryDays;
    }

    public void setAutoExpiryDays(Integer autoExpiryDays) {
        this.autoExpiryDays = autoExpiryDays;
    }

    public String getSupportPhone() {
        return supportPhone;
    }

    public void setSupportPhone(String supportPhone) {
        this.supportPhone = supportPhone;
    }
}
