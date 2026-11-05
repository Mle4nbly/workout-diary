import { describe, expect, it, vi } from "vitest";
import userEvent from '@testing-library/user-event';
import { render, screen, waitFor } from "@testing-library/react";
import { ExerciseForm } from "./ExerciseForm";

describe('ExerciseForm', () => {
  it('не отправляет форму с пустыми полями и выводит ошибки', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<ExerciseForm onSubmit={onSubmit} submitLabel="Создать"/>);

    await user.click(screen.getByRole('button', { name: 'Создать' }));

    expect(screen.getByText('Обязательное поле')).toBeInTheDocument();
    expect(screen.getByText('Выберите группу мышц')).toBeInTheDocument();

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('отправляет заполненную форму с очищенными данными', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    render(<ExerciseForm onSubmit={onSubmit} submitLabel="Создать"/>);

    await user.type(screen.getByLabelText('Название'), ' Присед ');
    await user.selectOptions(screen.getByLabelText('Группа мышц'), 'Ноги');
    await user.click(screen.getByRole('button', { name: 'Создать' }));

    expect(onSubmit).toHaveBeenCalledOnce();
    expect(onSubmit).toHaveBeenCalledWith({ name: 'Присед', muscleGroupId: 'legs' });

    await waitFor(() => {
      expect(screen.getByLabelText('Название')).toHaveValue('');
      expect(screen.getByLabelText('Группа мышц')).toHaveValue('');
    });
  });

  it('кнопка создания блокируется во время отправки, а подпись меняется на "Сохранение..."', async () => {
    let finish!: () => void;
    const pending = new Promise<void>((resolve) => {
      finish = resolve;
    });

    const user = userEvent.setup();
    const onSubmit = vi.fn().mockReturnValue(pending);
    render(<ExerciseForm onSubmit={onSubmit} submitLabel="Создать"/>);

    await user.type(screen.getByLabelText('Название'), ' Присед ');
    await user.selectOptions(screen.getByLabelText('Группа мышц'), 'Ноги');
    await user.click(screen.getByRole('button', { name: 'Создать' }));

    expect(screen.getByRole('button', { name: 'Сохранение...' })).toBeDisabled();

    finish();

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Создать' })).toBeEnabled();
    });
  });

  it('показывает ошибку в форме после неудачного запроса', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockRejectedValue(new Error('Ошибка сохранения'));
    render(<ExerciseForm onSubmit={onSubmit} submitLabel="Создать"/>);

    await user.type(screen.getByLabelText('Название'), ' Присед ');
    await user.selectOptions(screen.getByLabelText('Группа мышц'), 'Ноги');
    await user.click(screen.getByRole('button', { name: 'Создать' }));


    expect(await screen.findByText('Ошибка сохранения')).toBeInTheDocument();

    expect(screen.getByLabelText('Название')).toHaveValue(' Присед ');
    expect(screen.getByLabelText('Группа мышц')).toHaveValue('legs');
  });

  it('показывает кнопку отмены, если передать onClose', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    const onClose = vi.fn();
    render(<ExerciseForm onSubmit={onSubmit} onClose={onClose} submitLabel="Сохранить"/>);

    expect(screen.getByRole('button', { name: 'Отменить' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Отменить' }));

    expect(onClose).toHaveBeenCalledOnce();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('не показывает кнопку отмены, если не передать onClose', () => {
    const onSubmit = vi.fn();
    render(<ExerciseForm onSubmit={onSubmit} submitLabel="Сохранить"/>);

    expect(screen.queryByRole('button', { name: 'Отменить' })).not.toBeInTheDocument();
  })
});