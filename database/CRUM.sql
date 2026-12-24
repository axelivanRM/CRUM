-- =============================================================================
-- ESQUEMA DE BASE DE DATOS: CRUM
-- Sistema de Coordinación y Despacho de Emergencias Médicas
-- =============================================================================

CREATE TABLE IF NOT EXISTS users (
    user_id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('AMBULANCE', 'OPERATOR', 'ADMIN')),
	totp_enabled boolean DEFAULT false,
	totp_secret_encrypted  TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS sessions (
    session_id SERIAL PRIMARY KEY,
    user_id INT NOT NULL,
    token VARCHAR(255) NOT NULL UNIQUE,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_session_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS operators (
    operator_id INT PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    headquarters VARCHAR(100) NOT NULL,
    CONSTRAINT fk_operator_user
        FOREIGN KEY (operator_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS ambulances (
    ambulance_id INT PRIMARY KEY,
    license_plate VARCHAR(10) NOT NULL,
    ambulance_type VARCHAR(15) NOT NULL CHECK (ambulance_type IN ('TRANSPORT', 'BASIC', 'ADVANCED', 'INTENSIVE')),
    operational_base VARCHAR(100) NOT NULL,
    CONSTRAINT fk_ambulance_user
        FOREIGN KEY (ambulance_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS hospitals (
    hospital_id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    contact_phone VARCHAR(10),
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    address varchar(255),
    address VARCHAR(255);
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS emergencies (
    emergency_id SERIAL PRIMARY KEY,
    operator_id INT NOT NULL,
    contact_phone VARCHAR(20) NOT NULL,
    emergency_type VARCHAR(10) NOT NULL
        CHECK (emergency_type IN ('HIGH', 'MEDIUM', 'LOW')),
    status VARCHAR(10) NOT NULL DEFAULT 'ACTIVE'
        CHECK (status IN ('ACTIVE', 'COMPLETED', 'CANCELLED')),
    description TEXT,
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    address varchar(255),
    started_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    closed_at TIMESTAMP WITH TIME ZONE,
    tracking JSONB,
    CONSTRAINT fk_emergency_operator
        FOREIGN KEY (operator_id)
        REFERENCES operators(operator_id)
        ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS assignments (
    assignment_id SERIAL PRIMARY KEY,
    emergency_id INT NOT NULL,
    ambulance_id INT,
    requested_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    assigned_at TIMESTAMP WITH TIME ZONE,
    requested_ambulance_type VARCHAR(15) NOT NULL
        CHECK (requested_ambulance_type IN ('TRANSPORT', 'BASIC', 'ADVANCED', 'INTENSIVE')),
    justification VARCHAR(100),
    tracking_JSON JSONB,
    numeric_rating SMALLINT CHECK (numeric_rating BETWEEN 1 AND 5),
    comment TEXT,
    status VARCHAR(20) NOT NULL DEFAULT 'SEARCHING'
        CHECK (status IN ('SEARCHING', 'ASSIGNING', 'PENDING_APPROVAL', 'EN_ROUTE', 'ON_SCENE', 'HOSPITAL_REQUEST', 'TRANSPORTING', 'ON_HOSPITAL', 'CONNECTION_LOST', 'COMPLETED', 'CANCELLED')),
    CONSTRAINT fk_assignment_emergency
        FOREIGN KEY (emergency_id)
        REFERENCES emergencies(emergency_id)
        ON DELETE CASCADE,
    CONSTRAINT fk_assignment_ambulance
        FOREIGN KEY (ambulance_id)
        REFERENCES ambulances(ambulance_id)
        ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS tracking (
    tracking_id SERIAL PRIMARY KEY,
    assignment_id INT NOT NULL,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    event TEXT NOT NULL,
    data JSONB,
    CONSTRAINT fk_trackng_assignment
        FOREIGN KEY (assignment_id)
        REFERENCES assignments(assignment_id)
        ON DELETE CASCADE
);

CREATE TABLE messages (
    message_id SERIAL PRIMARY KEY,
    assignment_id INT NOT NULL,
    sender_id INT NOT NULL,
    receiver_id INT NOT NULL,
    content TEXT NOT NULL,
    sent_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    received_at TIMESTAMP WITH TIME ZONE,
    read_at TIMESTAMP WITH TIME ZONE,
    status VARCHAR(10) NOT NULL DEFAULT 'SENT'
        CHECK (status IN ('SENT', 'RECEIVED', 'READ', 'FAILED')),
    CONSTRAINT fk_messages_assignment
        FOREIGN KEY (assignment_id)
        REFERENCES assignments(assignment_id)
        ON DELETE CASCADE,
    CONSTRAINT fk_messages_sender
        FOREIGN KEY (sender_id)
        REFERENCES users(user_id)
        ON DELETE RESTRICT,
    CONSTRAINT fk_messages_receiver
        FOREIGN KEY (receiver_id)
        REFERENCES users(user_id)
        ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS hospital_transfers (
    hospital_transfer_id SERIAL PRIMARY KEY,
    assignment_id INT NOT NULL UNIQUE,
    hospital_id INT,
    requested_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    transfer_started_at TIMESTAMP WITH TIME ZONE,
    transfer_completed_at TIMESTAMP WITH TIME ZONE,
    CONSTRAINT fk_transfer_assignment
        FOREIGN KEY (assignment_id)
        REFERENCES assignments(assignment_id)
        ON DELETE CASCADE,
    CONSTRAINT fk_transfer_hospital
        FOREIGN KEY (hospital_id)
        REFERENCES hospitals(hospital_id)
        ON DELETE RESTRICT,
    CONSTRAINT chk_transfer_timestamps CHECK (
        transfer_completed_at IS NULL
        OR (
            transfer_started_at IS NOT NULL
            AND transfer_completed_at >= transfer_started_at
        )
    )
);

-- =============================================================================
-- ÍNDICES RECOMENDADOS (Optimización de búsquedas y coordenadas)
-- =============================================================================
--CREATE INDEX IF NOT EXISTS idx_emergencias_operador ON emergencias(id_operador);
--CREATE INDEX IF NOT EXISTS idx_asignaciones_emergencia ON asignaciones(id_emergencia);
--CREATE INDEX IF NOT EXISTS idx_asignaciones_ambulancia ON asignaciones(id_ambulancia);
--CREATE INDEX IF NOT EXISTS idx_mensajes_asignacion ON mensajes(id_asignacion);