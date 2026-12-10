package com.example.hostelmanagementsystem.service.impl;

import com.example.hostelmanagementsystem.dto.HostelStudentDTO;
import com.example.hostelmanagementsystem.entity.HostelStudent;
import com.example.hostelmanagementsystem.exception.ResourceNotFoundException;
import com.example.hostelmanagementsystem.repository.HostelRepository;
import com.example.hostelmanagementsystem.service.HostelService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
@Transactional
public class HostelServiceImpl implements HostelService {
    private final HostelRepository hostelRepository;

    public HostelServiceImpl(HostelRepository hostelRepository) {
        this.hostelRepository = hostelRepository;
    }

    @Override
    public HostelStudentDTO addStudent(HostelStudentDTO dto) {
        validateFees(dto);
        HostelStudent student = toEntity(dto, new HostelStudent());
        return toDTO(hostelRepository.save(student));
    }

    @Override
    @Transactional(readOnly = true)
    public List<HostelStudentDTO> getAllStudents() {
        return hostelRepository.findAll().stream().map(this::toDTO).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public HostelStudentDTO getStudentById(Integer id) {
        return toDTO(findStudent(id));
    }

    @Override
    public HostelStudentDTO updateStudent(Integer id, HostelStudentDTO dto) {
        validateFees(dto);
        HostelStudent student = findStudent(id);
        toEntity(dto, student);
        return toDTO(hostelRepository.save(student));
    }

    @Override
    public void deleteStudent(Integer id) {
        hostelRepository.delete(findStudent(id));
    }

    @Override
    @Transactional(readOnly = true)
    public List<HostelStudentDTO> getPendingFeeStudents(BigDecimal amount) {
        return hostelRepository.findByPendingFeesGreaterThan(amount).stream().map(this::toDTO).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<HostelStudentDTO> getStudentsByRoom(String roomNumber) {
        return hostelRepository.findByRoomNumber(roomNumber).stream().map(this::toDTO).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<HostelStudentDTO> getAdmissionsBetween(LocalDate start, LocalDate end) {
        if (start.isAfter(end)) throw new IllegalArgumentException("Start date must be on or before end date.");
        return hostelRepository.findByAdmissionDateBetween(start, end).stream().map(this::toDTO).toList();
    }

    private HostelStudent findStudent(Integer id) {
        return hostelRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with ID: " + id));
    }

    private void validateFees(HostelStudentDTO dto) {
        if (dto.getTotalFees().compareTo(BigDecimal.ZERO) < 0 ||
                dto.getFeesPaid().compareTo(BigDecimal.ZERO) < 0) {
            throw new IllegalArgumentException("Fee values cannot be negative.");
        }
        if (dto.getFeesPaid().compareTo(dto.getTotalFees()) > 0) {
            throw new IllegalArgumentException("Fees paid cannot be greater than total fees.");
        }
    }

    private HostelStudent toEntity(HostelStudentDTO dto, HostelStudent student) {
        student.setStudentName(dto.getStudentName().trim());
        student.setRoomNumber(dto.getRoomNumber());
        student.setAdmissionDate(dto.getAdmissionDate());
        student.setTotalFees(dto.getTotalFees());
        student.setFeesPaid(dto.getFeesPaid());
        student.setPendingFees(dto.getTotalFees().subtract(dto.getFeesPaid()));
        return student;
    }

    private HostelStudentDTO toDTO(HostelStudent student) {
        HostelStudentDTO dto = new HostelStudentDTO();
        dto.setStudentId(student.getStudentId());
        dto.setStudentName(student.getStudentName());
        dto.setRoomNumber(student.getRoomNumber());
        dto.setAdmissionDate(student.getAdmissionDate());
        dto.setTotalFees(student.getTotalFees());
        dto.setFeesPaid(student.getFeesPaid());
        dto.setPendingFees(student.getPendingFees());
        return dto;
    }
}
