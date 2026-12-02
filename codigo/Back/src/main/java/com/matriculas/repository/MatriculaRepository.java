package com.matriculas.repository;

import com.matriculas.model.entity.Matricula;
import com.matriculas.model.types.StatusMatricula;
import com.matriculas.model.types.TipoMatricula;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface MatriculaRepository extends MongoRepository<Matricula, String> {

    List<Matricula> findByAlunoId(String alunoId);

    List<Matricula> findByAlunoIdAndPeriodoId(String alunoId, String periodoId);

    List<Matricula> findByDisciplinaId(String disciplinaId);

    List<Matricula> findByPeriodoId(String periodoId);

    List<Matricula> findByPeriodoIdAndStatus(String periodoId, StatusMatricula status);

    List<Matricula> findByStatus(StatusMatricula status);

    List<Matricula> findByAlunoIdAndStatus(String alunoId, StatusMatricula status);

    List<Matricula> findByAlunoIdAndPeriodoIdAndStatus(String alunoId, String periodoId, StatusMatricula status);

    List<Matricula> findByAlunoIdAndPeriodoIdAndTipoAndStatus(String alunoId, String periodoId,
                                                             TipoMatricula tipo, StatusMatricula status);

    List<Matricula> findByDisciplinaIdAndStatus(String disciplinaId, StatusMatricula status);

    List<Matricula> findByAlunoIdAndDisciplinaIdAndPeriodoId(String alunoId, String disciplinaId, String periodoId);

    long countByDisciplinaIdAndStatus(String disciplinaId, StatusMatricula status);

    long countByAlunoIdAndPeriodoIdAndStatus(String alunoId, String periodoId, StatusMatricula status);

    long countByAlunoIdAndPeriodoIdAndTipoAndStatus(String alunoId, String periodoId, TipoMatricula tipo,
                                                   StatusMatricula status);

    long countByStatus(StatusMatricula status);
}
