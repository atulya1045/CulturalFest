package com.fsd.event.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "participant_activity")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ParticipantActivity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "participant_id", nullable = false)
    private User participant;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "activity_id", nullable = false)
    private Activity activity;
} 