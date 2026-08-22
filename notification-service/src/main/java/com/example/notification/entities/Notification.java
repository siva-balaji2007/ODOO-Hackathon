package com.example.notification.entities;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import javax.persistence.*;
import java.io.Serializable;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "notification")
public class Notification implements Serializable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * Identity as known by the Auth Service (JWT subject / "id" claim).
     * This is the field notification ownership and access control is based on,
     * since it is the only identity guaranteed to be present on every
     * authenticated request today.
     */
    @Column(nullable = false)
    private String recipientUserId;

    /**
     * Business-side identity as known by the HRMS services (Employee Service,
     * Leave Service, Payroll Service, etc). Optional because not every caller
     * of POST /internal/notifications will necessarily know it, and the
     * current Auth token does not carry it either.
     */
    private String recipientEmployeeId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private NotificationType type;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false, length = 1000)
    private String message;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Severity severity;

    private String referenceType;

    private String referenceId;

    @Column(nullable = false)
    private boolean isRead = false;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
}
