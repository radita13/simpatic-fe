'use client';

import { useState } from 'react';
import { Building2, Users, UserPlus, Trash2, UserMinus, Pencil } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Stase, StaseGroup } from '@/types/stase';
import { Hospital } from '@/types/hospital';
import DeleteGroupDialog from './DeleteGroupDialog';
import EditGroupDialog from './EditGroupDialog';
import StudentPlottingDialog from './StudentPlottingDialog';
import { removeGroupMemberAction } from '@/app/actions/admin/stase';
import { toast } from 'sonner';

interface StaseGroupListProps {
  stase: Stase;
  hospitals: Hospital[];
}

export default function StaseGroupList({ stase, hospitals }: StaseGroupListProps) {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isPlottingOpen, setIsPlottingOpen] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<StaseGroup | null>(null);

  const groups = stase.staseGroups || [];

  const handleAction = (group: StaseGroup, action: 'edit' | 'delete' | 'plot') => {
    setSelectedGroup(group);
    if (action === 'edit') setIsEditOpen(true);
    if (action === 'delete') setIsDeleteOpen(true);
    if (action === 'plot') setIsPlottingOpen(true);
  };

  const handleRemoveMember = async (groupId: string, studentId: string, studentName: string) => {
    if (!confirm(`Apakah Anda yakin ingin mengeluarkan ${studentName} dari kelompok ini?`)) return;

    try {
      const result = await removeGroupMemberAction(stase.id, groupId, studentId);
      if (result.success) {
        toast.success(result.message);
      } else {
        toast.error(result.message);
      }
    } catch {
      toast.error('Gagal mengeluarkan mahasiswa');
    }
  };

  if (groups.length === 0) {
    return (
      <div className='flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50/50 py-20 text-center'>
        <Users className='mb-4 size-12 text-slate-300' />
        <h3 className='text-sm font-black tracking-widest text-slate-400 uppercase'>
          Belum ada kelompok klinis
        </h3>
        <p className='mt-1 text-xs font-medium text-slate-500'>
          Klik tombol &quot;Tambah Kelompok&quot; untuk mulai memetakan rumah sakit dan plotting
          mahasiswa.
        </p>
      </div>
    );
  }

  return (
    <div className='grid grid-cols-1 gap-6 xl:grid-cols-2'>
      {groups.map((group) => (
        <Card
          key={group.id}
          className='gap-0 overflow-hidden rounded-3xl border-slate-200 p-0 shadow-sm transition-all hover:shadow-md'
        >
          <CardHeader className='bg-slate-50/80 px-6 py-4'>
            <div className='flex items-center justify-between'>
              <div className='flex items-center gap-4'>
                <div className='flex size-10 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-slate-100'>
                  <Building2 className='size-5 text-blue-600' />
                </div>
                <div>
                  <CardTitle className='text-lg font-black tracking-tight text-slate-800'>
                    {group.name}
                  </CardTitle>
                  <p className='flex items-center gap-1.5 text-[10px] font-black tracking-tighter text-slate-400 uppercase'>
                    {group.hospital?.name || 'N/A'}
                  </p>
                </div>
              </div>
              <div className='flex items-center gap-1'>
                <Button
                  variant='ghost'
                  size='icon'
                  className='size-8 cursor-pointer rounded-lg bg-amber-100 text-amber-500 hover:bg-amber-50 hover:text-amber-500'
                  onClick={() => handleAction(group, 'edit')}
                >
                  <Pencil className='size-4' />
                </Button>
                <Button
                  variant='ghost'
                  size='icon'
                  className='size-8 cursor-pointer rounded-lg bg-red-100 text-red-500 hover:bg-red-50 hover:text-red-500'
                  onClick={() => handleAction(group, 'delete')}
                >
                  <Trash2 className='size-4' />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className='p-0'>
            {/* Member List */}
            <div className='p-6'>
              <div className='mb-4 flex items-center justify-between'>
                <div className='flex items-center gap-2 text-xs font-bold text-slate-500 uppercase'>
                  <Users className='size-4' />
                  Mahasiswa Terplot
                </div>
                <Button
                  onClick={() => handleAction(group, 'plot')}
                  size='sm'
                  variant='ghost'
                  className='h-10 cursor-pointer rounded-lg bg-blue-50 text-[12px] font-bold text-blue-700 transition-all hover:bg-blue-50 hover:text-blue-600'
                >
                  <UserPlus className='mr-1 size-4' />
                  Tambah Mahasiswa
                </Button>
              </div>

              <div className='space-y-2'>
                {!group.members || group.members.length === 0 ? (
                  <p className='py-4 text-center text-[13px] font-bold text-slate-400 italic'>
                    Belum ada mahasiswa yang ditambahkan ke kelompok ini.
                  </p>
                ) : (
                  group.members.map((member) => (
                    <div
                      key={member.studentId}
                      className='group/member flex items-center justify-between rounded-xl border border-transparent bg-slate-50/50 p-3 transition-all hover:border-slate-200 hover:bg-white'
                    >
                      <div className='flex items-center gap-3'>
                        <div className='flex size-8 items-center justify-center rounded-lg bg-white text-xs font-black text-slate-500 uppercase shadow-sm ring-1 ring-slate-100'>
                          {member.student?.name.charAt(0)}
                        </div>
                        <div className='flex flex-col'>
                          <span className='text-sm font-bold text-slate-800'>
                            {member.student?.name}
                          </span>
                          <span className='text-[10px] font-bold tracking-tighter text-slate-400 uppercase'>
                            NIM: {member.student?.nim}
                          </span>
                        </div>
                      </div>
                      <Button
                        variant='ghost'
                        size='icon'
                        className='size-8 shrink-0 rounded-lg text-slate-300 opacity-0 transition-opacity group-hover/member:opacity-100 hover:bg-red-50 hover:text-red-600'
                        onClick={() =>
                          handleRemoveMember(
                            group.id,
                            member.studentId,
                            member.student?.name || 'Mahasiswa',
                          )
                        }
                      >
                        <UserMinus className='size-4' />
                      </Button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Dialogs */}
      {selectedGroup && (
        <>
          <EditGroupDialog
            open={isEditOpen}
            onOpenChange={setIsEditOpen}
            group={selectedGroup}
            hospitals={hospitals}
            staseId={stase.id}
          />
          <DeleteGroupDialog
            open={isDeleteOpen}
            onOpenChange={setIsDeleteOpen}
            groupId={selectedGroup.id}
            groupName={selectedGroup.name}
            staseId={stase.id}
          />
          <StudentPlottingDialog
            open={isPlottingOpen}
            onOpenChange={setIsPlottingOpen}
            group={selectedGroup}
            staseId={stase.id}
          />
        </>
      )}
    </div>
  );
}
