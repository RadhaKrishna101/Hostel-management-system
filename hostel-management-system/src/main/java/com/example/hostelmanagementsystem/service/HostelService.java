package com.example.hostelmanagementsystem.service;

import com.example.hostelmanagementsystem.dto.HostelStudentDTO;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public interface HostelService {
    HostelStudentDTO addStudent(HostelStudentDTO dto);
    List<HostelStudentDTO> getAllStudents();
    HostelStudentDTO getStudentById(Integer id);
    HostelStudentDTO updateStudent(Integer id, HostelStudentDTO dto);
    void deleteStudent(Integer id);
    List<HostelStudentDTO> getPendingFeeStudents(BigDecimal amount);
    List<HostelStudentDTO> getStudentsByRoom(String roomNumber);
    List<HostelStudentDTO> getAdmissionsBetween(LocalDate start, LocalDate end);
}
