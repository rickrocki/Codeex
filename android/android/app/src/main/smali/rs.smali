.class public final Lrs;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/AutoCloseable;
.implements Lur;


# instance fields
.field public final W:Lf21;

.field public final X:Lf21;

.field public final Y:Laq2;

.field public final Z:Lus2;

.field public final a0:Lao;

.field public final b0:Lox0;

.field public final c0:Lnx0;

.field public final d0:Lmc;

.field public final e0:Lps;

.field public final f0:Lss;

.field public final g0:Lts;

.field public final h0:Li21;

.field public final i0:Lp70;

.field public final j0:Lv60;

.field public final k0:Lvb;


# direct methods
.method public constructor <init>(Ljs;Lot;Lf21;Lf21;Laq2;Lus2;Lao;Lox0;Lnx0;Lmc;Lps;Lss;Lts;Li21;Lp70;Lv60;)V
    .locals 20

    move-object/from16 v0, p0

    move-object/from16 v1, p1

    move-object/from16 v2, p5

    iget-object v3, v1, Ljs;->d:Ljava/util/ArrayList;

    iget v4, v1, Ljs;->h:I

    invoke-virtual/range {p2 .. p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual/range {p3 .. p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual/range {p4 .. p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    iget-object v5, v2, Laq2;->c0:Ljava/util/List;

    invoke-virtual/range {p6 .. p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual/range {p7 .. p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual/range {p8 .. p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual/range {p9 .. p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual/range {p10 .. p10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual/range {p12 .. p12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual/range {p13 .. p13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual/range {p14 .. p14}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual/range {p15 .. p15}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual/range {p16 .. p16}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    move-object/from16 v6, p3

    .line 2
    iput-object v6, v0, Lrs;->W:Lf21;

    move-object/from16 v6, p4

    .line 3
    iput-object v6, v0, Lrs;->X:Lf21;

    .line 4
    iput-object v2, v0, Lrs;->Y:Laq2;

    move-object/from16 v6, p6

    .line 5
    iput-object v6, v0, Lrs;->Z:Lus2;

    move-object/from16 v6, p7

    .line 6
    iput-object v6, v0, Lrs;->a0:Lao;

    move-object/from16 v6, p8

    .line 7
    iput-object v6, v0, Lrs;->b0:Lox0;

    move-object/from16 v6, p9

    .line 8
    iput-object v6, v0, Lrs;->c0:Lnx0;

    move-object/from16 v6, p10

    .line 9
    iput-object v6, v0, Lrs;->d0:Lmc;

    move-object/from16 v6, p11

    .line 10
    iput-object v6, v0, Lrs;->e0:Lps;

    move-object/from16 v6, p12

    .line 11
    iput-object v6, v0, Lrs;->f0:Lss;

    move-object/from16 v6, p13

    .line 12
    iput-object v6, v0, Lrs;->g0:Lts;

    move-object/from16 v6, p14

    .line 13
    iput-object v6, v0, Lrs;->h0:Li21;

    move-object/from16 v6, p15

    .line 14
    iput-object v6, v0, Lrs;->i0:Lp70;

    move-object/from16 v6, p16

    .line 15
    iput-object v6, v0, Lrs;->j0:Lv60;

    const/4 v6, 0x0

    .line 16
    invoke-static {v6}, Lfv3;->a(Z)Lvb;

    move-result-object v7

    iput-object v7, v0, Lrs;->k0:Lvb;

    .line 17
    iget-object v7, v1, Ljs;->a:Ljava/lang/String;

    .line 18
    iget-object v8, v1, Ljs;->p:Lv40;

    if-eqz v8, :cond_0

    .line 19
    iget-object v8, v8, Lv40;->b:Ljava/util/Set;

    goto :goto_0

    :cond_0
    const/4 v8, 0x0

    .line 20
    :goto_0
    sget-object v10, Landroid/hardware/camera2/CameraCharacteristics;->LENS_FACING:Landroid/hardware/camera2/CameraCharacteristics$Key;

    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    move-object/from16 v11, p2

    check-cast v11, Lio;

    invoke-virtual {v11, v10}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    move-result-object v10

    check-cast v10, Ljava/lang/Integer;

    .line 21
    const-string v12, "External"

    const-string v13, "Unknown"

    const/4 v14, 0x2

    const/4 v15, 0x1

    if-eqz v10, :cond_3

    invoke-virtual {v10}, Ljava/lang/Integer;->intValue()I

    move-result v16

    if-nez v16, :cond_1

    const-string v10, "Front"

    goto :goto_1

    .line 22
    :cond_1
    invoke-virtual {v10}, Ljava/lang/Integer;->intValue()I

    move-result v6

    if-ne v6, v15, :cond_2

    const-string v10, "Back"

    goto :goto_1

    .line 23
    :cond_2
    invoke-virtual {v10}, Ljava/lang/Integer;->intValue()I

    move-result v6

    if-ne v6, v14, :cond_3

    move-object v10, v12

    goto :goto_1

    :cond_3
    move-object v10, v13

    .line 24
    :goto_1
    sget-object v6, Landroid/hardware/camera2/CameraCharacteristics;->INFO_SUPPORTED_HARDWARE_LEVEL:Landroid/hardware/camera2/CameraCharacteristics$Key;

    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {v11, v6}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    move-result-object v6

    check-cast v6, Ljava/lang/Integer;

    if-nez v6, :cond_4

    const/16 p4, 0x0

    goto :goto_2

    .line 25
    :cond_4
    invoke-virtual {v6}, Ljava/lang/Integer;->intValue()I

    move-result v16

    if-nez v16, :cond_5

    const-string v12, "Limited"

    const/16 p4, 0x0

    goto :goto_3

    :cond_5
    const/16 p4, 0x0

    .line 26
    invoke-virtual {v6}, Ljava/lang/Integer;->intValue()I

    move-result v9

    if-ne v9, v15, :cond_6

    const-string v12, "Full"

    goto :goto_3

    .line 27
    :cond_6
    invoke-virtual {v6}, Ljava/lang/Integer;->intValue()I

    move-result v9

    if-ne v9, v14, :cond_7

    const-string v12, "Legacy"

    goto :goto_3

    :cond_7
    :goto_2
    if-eqz v6, :cond_8

    .line 28
    invoke-virtual {v6}, Ljava/lang/Integer;->intValue()I

    move-result v9

    const/4 v14, 0x3

    if-ne v9, v14, :cond_8

    const-string v12, "Level 3"

    goto :goto_3

    :cond_8
    if-eqz v6, :cond_9

    .line 29
    invoke-virtual {v6}, Ljava/lang/Integer;->intValue()I

    move-result v6

    const/4 v9, 0x4

    if-eq v6, v9, :cond_a

    :cond_9
    move-object v12, v13

    :cond_a
    :goto_3
    if-ne v4, v15, :cond_b

    .line 30
    const-string v13, "High Speed"

    goto :goto_4

    :cond_b
    if-nez v4, :cond_c

    .line 31
    const-string v13, "Normal"

    goto :goto_4

    :cond_c
    const/4 v6, 0x2

    if-ne v4, v6, :cond_d

    .line 32
    const-string v13, "Extension"

    .line 33
    :cond_d
    :goto_4
    sget-object v6, Landroid/hardware/camera2/CameraCharacteristics;->REQUEST_AVAILABLE_CAPABILITIES:Landroid/hardware/camera2/CameraCharacteristics$Key;

    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {v11, v6}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    move-result-object v6

    check-cast v6, [I

    if-eqz v6, :cond_e

    const/16 v9, 0xb

    .line 34
    invoke-static {v6, v9}, Lbb;->e([II)Z

    move-result v6

    if-eqz v6, :cond_e

    .line 35
    const-string v6, "Logical"

    goto :goto_5

    .line 36
    :cond_e
    const-string v6, "Physical"

    .line 37
    :goto_5
    new-instance v9, Ljava/lang/StringBuilder;

    invoke-direct {v9}, Ljava/lang/StringBuilder;-><init>()V

    .line 38
    new-instance v11, Ljava/lang/StringBuilder;

    invoke-direct {v11}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v11, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    const-string v14, " (Camera "

    invoke-virtual {v11, v14}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v11, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v14, ")\n"

    invoke-virtual {v11, v14}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v11}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v11

    invoke-virtual {v9, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 39
    const-string v11, "\n"

    if-eqz v8, :cond_f

    move/from16 p6, v15

    .line 40
    new-instance v15, Ljava/lang/StringBuilder;

    move-object/from16 v16, v3

    const-string v3, "  Concurrent: "

    invoke-direct {v15, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v15, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    invoke-virtual {v15, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v15}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v3

    invoke-virtual {v9, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    goto :goto_6

    :cond_f
    move-object/from16 v16, v3

    move/from16 p6, v15

    .line 41
    :goto_6
    const-string v3, " ("

    const-string v8, ", "

    .line 42
    const-string v15, "  Facing:    "

    invoke-static {v15, v10, v3, v6, v8}, Lo50;->s(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v3

    .line 43
    invoke-virtual {v3, v12}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v3, v14}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v3

    invoke-virtual {v9, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 44
    new-instance v3, Ljava/lang/StringBuilder;

    const-string v6, "  Mode:      "

    invoke-direct {v3, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v3, v13}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v3, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v3

    invoke-virtual {v9, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 45
    const-string v3, "Outputs:\n"

    invoke-virtual {v9, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 46
    iget-object v3, v2, Laq2;->d0:Ljava/util/ArrayList;

    .line 47
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    move-result v6

    const/4 v8, 0x0

    :goto_7
    if-ge v8, v6, :cond_1a

    invoke-virtual {v3, v8}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v12

    add-int/lit8 v8, v8, 0x1

    check-cast v12, Lxv;

    .line 48
    iget v13, v12, Lxv;->a:I

    .line 49
    iget-object v14, v2, Laq2;->b0:Lxo1;

    .line 50
    new-instance v15, Lbq2;

    invoke-direct {v15, v13}, Lbq2;-><init>(I)V

    .line 51
    invoke-virtual {v14, v15}, Lxo1;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v13

    check-cast v13, Lfd1;

    .line 52
    iget-object v12, v12, Lxv;->b:Ljava/util/ArrayList;

    .line 53
    invoke-virtual {v12}, Ljava/util/ArrayList;->size()I

    move-result v13

    const/4 v14, 0x0

    const/4 v15, 0x0

    :goto_8
    if-ge v15, v13, :cond_19

    invoke-virtual {v12, v15}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v17

    add-int/lit8 v15, v15, 0x1

    add-int/lit8 v18, v14, 0x1

    if-ltz v14, :cond_18

    move-object/from16 v10, v17

    check-cast v10, Lzp2;

    .line 54
    const-string v2, "  "

    invoke-virtual {v9, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    if-nez v14, :cond_11

    .line 55
    iget-object v2, v10, Lzp2;->k:Lxv;

    if-eqz v2, :cond_10

    .line 56
    iget v2, v2, Lxv;->a:I

    .line 57
    invoke-static {v2}, Lbq2;->a(I)Ljava/lang/String;

    move-result-object v2

    :goto_9
    const/16 v14, 0xc

    goto :goto_a

    .line 58
    :cond_10
    const-string v0, "stream"

    invoke-static {v0}, Lag1;->j(Ljava/lang/String;)V

    throw p4

    .line 59
    :cond_11
    const-string v2, ""

    goto :goto_9

    .line 60
    :goto_a
    invoke-static {v14, v2}, Lrq2;->B(ILjava/lang/String;)Ljava/lang/String;

    move-result-object v2

    invoke-virtual {v9, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 61
    iget v2, v10, Lzp2;->a:I

    iget-object v14, v10, Lzp2;->d:Ljava/lang/String;

    move-object/from16 v17, v3

    .line 62
    new-instance v3, Ljava/lang/StringBuilder;

    move-object/from16 v19, v5

    const-string v5, "Output-"

    invoke-direct {v3, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v2

    const/16 v3, 0xc

    .line 63
    invoke-static {v3, v2}, Lrq2;->B(ILjava/lang/String;)Ljava/lang/String;

    move-result-object v2

    invoke-virtual {v9, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 64
    iget-object v2, v10, Lzp2;->b:Landroid/util/Size;

    .line 65
    invoke-virtual {v2}, Landroid/util/Size;->toString()Ljava/lang/String;

    move-result-object v2

    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-static {v3, v2}, Lrq2;->B(ILjava/lang/String;)Ljava/lang/String;

    move-result-object v2

    invoke-virtual {v9, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 66
    iget v2, v10, Lzp2;->c:I

    .line 67
    invoke-static {v2}, Lag1;->h(I)Ljava/lang/String;

    move-result-object v2

    const/16 v3, 0x10

    .line 68
    invoke-static {v3, v2}, Lrq2;->B(ILjava/lang/String;)Ljava/lang/String;

    move-result-object v2

    invoke-virtual {v9, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 69
    iget-object v2, v10, Lzp2;->e:Ly02;

    .line 70
    const-string v3, "]"

    const-string v5, " ["

    if-eqz v2, :cond_12

    .line 71
    iget v2, v2, Ly02;->a:I

    .line 72
    invoke-static {v2}, Ly02;->a(I)Ljava/lang/String;

    move-result-object v2

    move/from16 p8, v6

    new-instance v6, Ljava/lang/StringBuilder;

    invoke-direct {v6, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v6, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v6, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v2

    invoke-virtual {v9, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    goto :goto_b

    :cond_12
    move/from16 p8, v6

    .line 73
    :goto_b
    iget-object v2, v10, Lzp2;->f:Lc12;

    if-eqz v2, :cond_13

    .line 74
    iget v2, v2, Lc12;->a:I

    .line 75
    invoke-static {v2}, Lc12;->a(I)Ljava/lang/String;

    move-result-object v2

    new-instance v6, Ljava/lang/StringBuilder;

    invoke-direct {v6, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v6, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v6, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v2

    invoke-virtual {v9, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 76
    :cond_13
    iget-object v2, v10, Lzp2;->g:Lx02;

    move-object v6, v12

    move/from16 p9, v13

    if-eqz v2, :cond_14

    .line 77
    iget-wide v12, v2, Lx02;->a:J

    .line 78
    invoke-static {v12, v13}, Lx02;->a(J)Ljava/lang/String;

    move-result-object v2

    new-instance v12, Ljava/lang/StringBuilder;

    invoke-direct {v12, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v12, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v12, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v12}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v2

    invoke-virtual {v9, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 79
    :cond_14
    iget-object v2, v10, Lzp2;->h:La12;

    .line 80
    const-string v12, ")"

    if-eqz v2, :cond_15

    .line 81
    iget-wide v0, v2, La12;->a:J

    .line 82
    const-string v2, "StreamUseCase(value="

    .line 83
    invoke-static {v2, v0, v1, v12}, Lc70;->j(Ljava/lang/String;JLjava/lang/String;)Ljava/lang/String;

    move-result-object v0

    .line 84
    new-instance v1, Ljava/lang/StringBuilder;

    invoke-direct {v1, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v1, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    invoke-virtual {v9, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 85
    :cond_15
    iget-object v0, v10, Lzp2;->j:Lb12;

    if-eqz v0, :cond_16

    .line 86
    iget-wide v0, v0, Lb12;->a:J

    .line 87
    const-string v2, "StreamUseHint(value="

    .line 88
    invoke-static {v2, v0, v1, v12}, Lc70;->j(Ljava/lang/String;JLjava/lang/String;)Ljava/lang/String;

    move-result-object v0

    .line 89
    new-instance v1, Ljava/lang/StringBuilder;

    invoke-direct {v1, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v1, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    invoke-virtual {v9, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 90
    :cond_16
    invoke-static {v14, v7}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    move-result v0

    if-nez v0, :cond_17

    .line 91
    invoke-virtual {v9, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 92
    new-instance v0, Lws;

    invoke-direct {v0, v14}, Lws;-><init>(Ljava/lang/String;)V

    .line 93
    invoke-virtual {v9, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 94
    invoke-virtual {v9, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 95
    :cond_17
    invoke-virtual {v9, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move/from16 v13, p9

    move-object v12, v6

    move-object/from16 v3, v17

    move/from16 v14, v18

    move-object/from16 v5, v19

    move/from16 v6, p8

    goto/16 :goto_8

    .line 96
    :cond_18
    invoke-static {}, Lq20;->l()V

    throw p4

    :cond_19
    move-object/from16 v2, p5

    goto/16 :goto_7

    :cond_1a
    move-object/from16 v19, v5

    .line 97
    invoke-interface/range {v19 .. v19}, Ljava/util/Collection;->isEmpty()Z

    move-result v0

    if-nez v0, :cond_1b

    .line 98
    const-string v0, "Inputs:\n"

    invoke-virtual {v9, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 99
    invoke-interface/range {v19 .. v19}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    move-result-object v0

    :goto_c
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    move-result v1

    if-eqz v1, :cond_1b

    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v1

    check-cast v1, Lxp2;

    .line 100
    const-string v2, " "

    invoke-virtual {v9, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 101
    iget v2, v1, Lxp2;->a:I

    .line 102
    new-instance v3, Ljava/lang/StringBuilder;

    const-string v5, "Input-"

    invoke-direct {v3, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v2

    const/16 v3, 0xc

    .line 103
    invoke-static {v3, v2}, Lrq2;->B(ILjava/lang/String;)Ljava/lang/String;

    move-result-object v2

    invoke-virtual {v9, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 104
    iget v1, v1, Lxp2;->b:I

    .line 105
    invoke-static {v1}, Lwp2;->a(I)Ljava/lang/String;

    move-result-object v1

    invoke-static {v3, v1}, Lrq2;->B(ILjava/lang/String;)Ljava/lang/String;

    move-result-object v1

    invoke-virtual {v9, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 106
    invoke-static/range {p6 .. p6}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    move-result-object v1

    invoke-static {v3, v1}, Lrq2;->B(ILjava/lang/String;)Ljava/lang/String;

    move-result-object v1

    invoke-virtual {v9, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 107
    invoke-virtual {v9, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    goto :goto_c

    :cond_1b
    move-object/from16 v1, p1

    .line 108
    iget v0, v1, Ljs;->f:I

    .line 109
    invoke-static {v0}, Lwd2;->a(I)Ljava/lang/String;

    move-result-object v0

    new-instance v2, Ljava/lang/StringBuilder;

    const-string v3, "Session Template: "

    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v2, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    invoke-virtual {v9, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 110
    const-string v0, "Session Parameters"

    .line 111
    iget-object v2, v1, Ljs;->g:Ljava/util/Map;

    .line 112
    invoke-static {v9, v0, v2}, Ldz3;->a(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/util/Map;)V

    .line 113
    invoke-static/range {p6 .. p6}, Lwd2;->a(I)Ljava/lang/String;

    move-result-object v0

    new-instance v2, Ljava/lang/StringBuilder;

    const-string v3, "Default Template: "

    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v2, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    invoke-virtual {v9, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 114
    const-string v0, "Default Parameters"

    .line 115
    iget-object v2, v1, Ljs;->i:Ljava/util/Map;

    .line 116
    invoke-static {v9, v0, v2}, Ldz3;->a(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/util/Map;)V

    .line 117
    const-string v0, "Required Parameters"

    .line 118
    iget-object v1, v1, Ljs;->l:Ljava/util/Map;

    .line 119
    invoke-static {v9, v0, v1}, Ldz3;->a(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/util/Map;)V

    .line 120
    invoke-virtual {v9}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    .line 121
    const-string v1, "CXCP"

    invoke-static {v1, v0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    move/from16 v0, p6

    if-ne v4, v0, :cond_20

    move-object/from16 v0, p0

    .line 122
    iget-object v1, v0, Lrs;->Y:Laq2;

    .line 123
    iget-object v1, v1, Laq2;->e0:Ljava/util/ArrayList;

    .line 124
    invoke-virtual {v1}, Ljava/util/ArrayList;->isEmpty()Z

    move-result v1

    if-nez v1, :cond_1f

    .line 125
    iget-object v1, v0, Lrs;->Y:Laq2;

    .line 126
    iget-object v1, v1, Laq2;->e0:Ljava/util/ArrayList;

    .line 127
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    move-result v1

    .line 128
    iget-object v2, v0, Lrs;->Y:Laq2;

    const/4 v6, 0x2

    if-gt v1, v6, :cond_1e

    .line 129
    iget-object v1, v2, Laq2;->e0:Ljava/util/ArrayList;

    if-eqz v1, :cond_1c

    .line 130
    invoke-virtual {v1}, Ljava/util/ArrayList;->isEmpty()Z

    move-result v2

    if-nez v2, :cond_21

    .line 131
    :cond_1c
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    move-result v2

    const/4 v6, 0x0

    :cond_1d
    if-ge v6, v2, :cond_21

    invoke-virtual {v1, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v3

    add-int/lit8 v6, v6, 0x1

    check-cast v3, Lzp2;

    .line 132
    invoke-virtual {v3}, Lzp2;->a()Z

    move-result v3

    if-nez v3, :cond_1d

    .line 133
    iget-object v0, v0, Lrs;->Y:Laq2;

    .line 134
    iget-object v0, v0, Laq2;->e0:Ljava/util/ArrayList;

    .line 135
    const-string v1, "HIGH_SPEED CameraGraph must only contain Preview and/or Video streams. Configured outputs are "

    .line 136
    invoke-static {v0, v1}, Lw41;->k(Ljava/lang/Object;Ljava/lang/String;)V

    throw p4

    .line 137
    :cond_1e
    iget-object v0, v2, Laq2;->e0:Ljava/util/ArrayList;

    .line 138
    const-string v1, "Cannot create a HIGH_SPEED CameraGraph with more than two outputs. Configured outputs are "

    .line 139
    invoke-static {v0, v1}, Lw41;->k(Ljava/lang/Object;Ljava/lang/String;)V

    throw p4

    .line 140
    :cond_1f
    const-string v0, "Cannot create a HIGH_SPEED CameraGraph without outputs."

    .line 141
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    throw p4

    :cond_20
    move-object/from16 v0, p0

    :cond_21
    if-eqz v16, :cond_23

    .line 142
    invoke-virtual/range {v16 .. v16}, Ljava/util/ArrayList;->isEmpty()Z

    move-result v1

    if-nez v1, :cond_22

    .line 143
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v2, 0x1f

    if-ge v1, v2, :cond_23

    .line 144
    invoke-virtual/range {v16 .. v16}, Ljava/util/ArrayList;->size()I

    move-result v1

    const/4 v2, 0x1

    if-le v1, v2, :cond_23

    .line 145
    const-string v0, "Multi resolution reprocessing not supported under Android S"

    .line 146
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    throw p4

    .line 147
    :cond_22
    const-string v0, "At least one InputConfiguration is required for reprocessing"

    .line 148
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    throw p4

    .line 149
    :cond_23
    iget-object v1, v0, Lrs;->Y:Laq2;

    .line 150
    iget-object v1, v1, Laq2;->b0:Lxo1;

    .line 151
    invoke-virtual {v1}, Lxo1;->isEmpty()Z

    move-result v1

    if-nez v1, :cond_24

    .line 152
    iget-object v0, v0, Lrs;->Z:Lus2;

    invoke-virtual {v0}, Lus2;->d()V

    :cond_24
    return-void
.end method


# virtual methods
.method public final close()V
    .locals 8

    .line 1
    iget-object v0, p0, Lrs;->k0:Lvb;

    .line 2
    .line 3
    invoke-virtual {v0}, Lvb;->a()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_7

    .line 8
    .line 9
    new-instance v0, Ljava/lang/StringBuilder;

    .line 10
    .line 11
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 12
    .line 13
    .line 14
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    const-string v1, "#close"

    .line 18
    .line 19
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    invoke-static {v0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 27
    .line 28
    .line 29
    const-string v0, "CXCP"

    .line 30
    .line 31
    new-instance v1, Ljava/lang/StringBuilder;

    .line 32
    .line 33
    const-string v2, "Closing "

    .line 34
    .line 35
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 36
    .line 37
    .line 38
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 39
    .line 40
    .line 41
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object v1

    .line 45
    invoke-static {v0, v1}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 46
    .line 47
    .line 48
    iget-object v0, p0, Lrs;->W:Lf21;

    .line 49
    .line 50
    iget-object v0, v0, Lf21;->c:Ld21;

    .line 51
    .line 52
    invoke-virtual {v0}, Ld21;->close()V

    .line 53
    .line 54
    .line 55
    iget-object v0, p0, Lrs;->a0:Lao;

    .line 56
    .line 57
    const-string v1, "Quirk: Closing "

    .line 58
    .line 59
    const-string v2, "Closed "

    .line 60
    .line 61
    iget-object v3, v0, Lao;->r:Ljava/lang/Object;

    .line 62
    .line 63
    monitor-enter v3

    .line 64
    :try_start_0
    invoke-virtual {v0}, Lao;->c()Z

    .line 65
    .line 66
    .line 67
    move-result v4

    .line 68
    const/4 v5, 0x0

    .line 69
    if-nez v4, :cond_5

    .line 70
    .line 71
    sget-object v4, Lrr;->b:Lrr;

    .line 72
    .line 73
    iput-object v4, v0, Lao;->t:Lgx3;

    .line 74
    .line 75
    const-string v4, "CXCP"

    .line 76
    .line 77
    new-instance v6, Ljava/lang/StringBuilder;

    .line 78
    .line 79
    invoke-direct {v6, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 80
    .line 81
    .line 82
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 83
    .line 84
    .line 85
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 86
    .line 87
    .line 88
    move-result-object v2

    .line 89
    invoke-static {v4, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 90
    .line 91
    .line 92
    iget-object v2, v0, Lao;->A:Lj83;

    .line 93
    .line 94
    iget-object v4, v0, Lao;->B:Lhz;

    .line 95
    .line 96
    iput-object v5, v0, Lao;->A:Lj83;

    .line 97
    .line 98
    iput-object v5, v0, Lao;->B:Lhz;

    .line 99
    .line 100
    iget-object v6, v0, Lao;->x:Lzg1;

    .line 101
    .line 102
    if-eqz v6, :cond_0

    .line 103
    .line 104
    invoke-interface {v6, v5}, Lzg1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 105
    .line 106
    .line 107
    :cond_0
    iget-object v6, v0, Lao;->D:Lgo2;

    .line 108
    .line 109
    if-eqz v6, :cond_1

    .line 110
    .line 111
    invoke-virtual {v6, v5}, Loh1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 112
    .line 113
    .line 114
    :cond_1
    iput-object v5, v0, Lao;->D:Lgo2;

    .line 115
    .line 116
    iget-object v6, v0, Lao;->E:Lgo2;

    .line 117
    .line 118
    if-eqz v6, :cond_2

    .line 119
    .line 120
    invoke-virtual {v6, v5}, Loh1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 121
    .line 122
    .line 123
    :cond_2
    iput-object v5, v0, Lao;->E:Lgo2;

    .line 124
    .line 125
    iget-object v6, v0, Lao;->F:Lgo2;

    .line 126
    .line 127
    if-eqz v6, :cond_3

    .line 128
    .line 129
    invoke-virtual {v6, v5}, Loh1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 130
    .line 131
    .line 132
    :cond_3
    iput-object v5, v0, Lao;->F:Lgo2;

    .line 133
    .line 134
    iget-object v6, v0, Lao;->j:Llo;

    .line 135
    .line 136
    invoke-static {v6}, Lc70;->t(Ljava/lang/Object;)V

    .line 137
    .line 138
    .line 139
    invoke-virtual {v0, v4, v2}, Lao;->b(Lhz;Lj83;)V

    .line 140
    .line 141
    .line 142
    iget-object v2, v0, Lao;->b:Ljs;

    .line 143
    .line 144
    iget-object v4, v2, Ljs;->n:Lls;

    .line 145
    .line 146
    iget-boolean v4, v4, Lls;->e:Z

    .line 147
    .line 148
    if-nez v4, :cond_4

    .line 149
    .line 150
    iget-object v4, v0, Lao;->g:Laq;

    .line 151
    .line 152
    iget-object v2, v2, Ljs;->a:Ljava/lang/String;

    .line 153
    .line 154
    invoke-virtual {v4, v2}, Laq;->a(Ljava/lang/String;)Z

    .line 155
    .line 156
    .line 157
    move-result v2

    .line 158
    if-eqz v2, :cond_5

    .line 159
    .line 160
    :cond_4
    const-string v2, "CXCP"

    .line 161
    .line 162
    iget-object v4, v0, Lao;->b:Ljs;

    .line 163
    .line 164
    iget-object v4, v4, Ljs;->a:Ljava/lang/String;

    .line 165
    .line 166
    invoke-static {v4}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 167
    .line 168
    .line 169
    move-result-object v4

    .line 170
    new-instance v6, Ljava/lang/StringBuilder;

    .line 171
    .line 172
    invoke-direct {v6, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 173
    .line 174
    .line 175
    invoke-virtual {v6, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 176
    .line 177
    .line 178
    const-string v1, " during "

    .line 179
    .line 180
    invoke-virtual {v6, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 181
    .line 182
    .line 183
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 184
    .line 185
    .line 186
    const-string v1, "#close"

    .line 187
    .line 188
    invoke-virtual {v6, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 189
    .line 190
    .line 191
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 192
    .line 193
    .line 194
    move-result-object v1

    .line 195
    invoke-static {v2, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 196
    .line 197
    .line 198
    iget-object v1, v0, Lao;->h:Ltp;

    .line 199
    .line 200
    iget-object v0, v0, Lao;->b:Ljs;

    .line 201
    .line 202
    iget-object v0, v0, Ljs;->a:Ljava/lang/String;

    .line 203
    .line 204
    invoke-virtual {v1, v0}, Ltp;->a(Ljava/lang/String;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 205
    .line 206
    .line 207
    :cond_5
    monitor-exit v3

    .line 208
    iget-object v0, p0, Lrs;->b0:Lox0;

    .line 209
    .line 210
    invoke-virtual {v0}, Lox0;->close()V

    .line 211
    .line 212
    .line 213
    iget-object v0, p0, Lrs;->c0:Lnx0;

    .line 214
    .line 215
    invoke-virtual {v0}, Lnx0;->close()V

    .line 216
    .line 217
    .line 218
    iget-object v0, p0, Lrs;->Z:Lus2;

    .line 219
    .line 220
    invoke-virtual {v0}, Lus2;->close()V

    .line 221
    .line 222
    .line 223
    iget-object v0, p0, Lrs;->Y:Laq2;

    .line 224
    .line 225
    invoke-virtual {v0}, Laq2;->close()V

    .line 226
    .line 227
    .line 228
    iget-object v0, p0, Lrs;->d0:Lmc;

    .line 229
    .line 230
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 231
    .line 232
    .line 233
    iget-object v1, v0, Lmc;->c:Ljava/lang/Object;

    .line 234
    .line 235
    monitor-enter v1

    .line 236
    :try_start_1
    invoke-virtual {v0}, Lmc;->a()Lnc;

    .line 237
    .line 238
    .line 239
    move-result-object v2

    .line 240
    iget-object v3, v0, Lmc;->d:Ljava/util/LinkedHashMap;

    .line 241
    .line 242
    invoke-interface {v3, p0}, Ljava/util/Map;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 243
    .line 244
    .line 245
    invoke-virtual {v0}, Lmc;->a()Lnc;

    .line 246
    .line 247
    .line 248
    move-result-object v3

    .line 249
    if-eqz v3, :cond_6

    .line 250
    .line 251
    invoke-virtual {v3, v2}, Lnc;->equals(Ljava/lang/Object;)Z

    .line 252
    .line 253
    .line 254
    move-result v2

    .line 255
    if-nez v2, :cond_6

    .line 256
    .line 257
    iget-object v2, v0, Lmc;->b:Leo2;

    .line 258
    .line 259
    iget-object v4, v0, Lmc;->a:Ln60;

    .line 260
    .line 261
    new-instance v6, Llc;

    .line 262
    .line 263
    const/4 v7, 0x1

    .line 264
    invoke-direct {v6, v0, v3, v5, v7}, Llc;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 265
    .line 266
    .line 267
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 268
    .line 269
    .line 270
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 271
    .line 272
    .line 273
    sget-object v0, Ls70;->Z:Ls70;

    .line 274
    .line 275
    new-instance v3, Lmu1;

    .line 276
    .line 277
    invoke-direct {v3, v2, v6, v5}, Lmu1;-><init>(Leo2;Lkotlin/jvm/functions/Function2;Lq60;)V

    .line 278
    .line 279
    .line 280
    invoke-static {v4, v5, v0, v3, v7}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 281
    .line 282
    .line 283
    :cond_6
    monitor-exit v1

    .line 284
    iget-object p0, p0, Lrs;->i0:Lp70;

    .line 285
    .line 286
    invoke-static {p0, v5}, Lyy3;->b(Lp70;Ljava/util/concurrent/CancellationException;)V

    .line 287
    .line 288
    .line 289
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 290
    .line 291
    .line 292
    return-void

    .line 293
    :catchall_0
    move-exception p0

    .line 294
    monitor-exit v1

    .line 295
    throw p0

    .line 296
    :catchall_1
    move-exception p0

    .line 297
    monitor-exit v3

    .line 298
    throw p0

    .line 299
    :cond_7
    return-void
.end method

.method public final e(Lq60;)Ljava/lang/Object;
    .locals 6

    .line 1
    instance-of v0, p1, Lqs;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p1

    .line 6
    check-cast v0, Lqs;

    .line 7
    .line 8
    iget v1, v0, Lqs;->Y:I

    .line 9
    .line 10
    const/high16 v2, -0x80000000

    .line 11
    .line 12
    and-int v3, v1, v2

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    sub-int/2addr v1, v2

    .line 17
    iput v1, v0, Lqs;->Y:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lqs;

    .line 21
    .line 22
    invoke-direct {v0, p0, p1}, Lqs;-><init>(Lrs;Lq60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p1, v0, Lqs;->W:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lqs;->Y:I

    .line 28
    .line 29
    const/4 v2, 0x1

    .line 30
    if-eqz v1, :cond_2

    .line 31
    .line 32
    if-ne v1, v2, :cond_1

    .line 33
    .line 34
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 35
    .line 36
    .line 37
    goto :goto_1

    .line 38
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 39
    .line 40
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 41
    .line 42
    .line 43
    const/4 p0, 0x0

    .line 44
    return-object p0

    .line 45
    :cond_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 46
    .line 47
    .line 48
    iput v2, v0, Lqs;->Y:I

    .line 49
    .line 50
    iget-object p1, p0, Lrs;->h0:Li21;

    .line 51
    .line 52
    invoke-virtual {p1, v0}, Li21;->a(Lq60;)Ljava/lang/Object;

    .line 53
    .line 54
    .line 55
    move-result-object p1

    .line 56
    sget-object v0, Lq70;->W:Lq70;

    .line 57
    .line 58
    if-ne p1, v0, :cond_3

    .line 59
    .line 60
    return-object v0

    .line 61
    :cond_3
    :goto_1
    move-object v1, p1

    .line 62
    check-cast v1, Lku1;

    .line 63
    .line 64
    new-instance v0, Lus;

    .line 65
    .line 66
    iget-object v4, p0, Lrs;->f0:Lss;

    .line 67
    .line 68
    iget-object v5, p0, Lrs;->g0:Lts;

    .line 69
    .line 70
    iget-object v2, p0, Lrs;->W:Lf21;

    .line 71
    .line 72
    iget-object v3, p0, Lrs;->j0:Lv60;

    .line 73
    .line 74
    invoke-direct/range {v0 .. v5}, Lus;-><init>(Lku1;Lf21;Lv60;Lss;Lts;)V

    .line 75
    .line 76
    .line 77
    return-object v0
.end method

.method public final h(ILandroid/view/Surface;)V
    .locals 6

    .line 1
    invoke-static {p1}, Lbq2;->a(I)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const-string v1, "#setSurface"

    .line 6
    .line 7
    invoke-virtual {v0, v1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    invoke-static {v0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    if-eqz p2, :cond_0

    .line 15
    .line 16
    invoke-virtual {p2}, Landroid/view/Surface;->isValid()Z

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    if-nez v0, :cond_0

    .line 21
    .line 22
    const-string v0, "CXCP"

    .line 23
    .line 24
    new-instance v1, Ljava/lang/StringBuilder;

    .line 25
    .line 26
    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    .line 27
    .line 28
    .line 29
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 30
    .line 31
    .line 32
    const-string v2, "#setSurface: "

    .line 33
    .line 34
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 35
    .line 36
    .line 37
    invoke-virtual {v1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    const-string v2, " is invalid"

    .line 41
    .line 42
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 43
    .line 44
    .line 45
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object v1

    .line 49
    invoke-static {v0, v1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 50
    .line 51
    .line 52
    :cond_0
    iget-object p0, p0, Lrs;->Z:Lus2;

    .line 53
    .line 54
    const-string v0, "Surface ("

    .line 55
    .line 56
    const-string v1, "Removed surface for "

    .line 57
    .line 58
    const-string v2, "Configured "

    .line 59
    .line 60
    const-string v3, "Refusing to configure "

    .line 61
    .line 62
    iget-object v4, p0, Lus2;->Z:Lxo1;

    .line 63
    .line 64
    invoke-virtual {v4}, Lxo1;->keySet()Ljava/util/Set;

    .line 65
    .line 66
    .line 67
    move-result-object v4

    .line 68
    new-instance v5, Lbq2;

    .line 69
    .line 70
    invoke-direct {v5, p1}, Lbq2;-><init>(I)V

    .line 71
    .line 72
    .line 73
    check-cast v4, Lyo1;

    .line 74
    .line 75
    iget-object v4, v4, Lyo1;->X:Lxo1;

    .line 76
    .line 77
    invoke-virtual {v4, v5}, Lxo1;->containsKey(Ljava/lang/Object;)Z

    .line 78
    .line 79
    .line 80
    move-result v4

    .line 81
    if-nez v4, :cond_f

    .line 82
    .line 83
    iget-object v4, p0, Lus2;->a0:Ljava/lang/Object;

    .line 84
    .line 85
    monitor-enter v4

    .line 86
    :try_start_0
    iget-boolean v5, p0, Lus2;->e0:Z

    .line 87
    .line 88
    if-eqz v5, :cond_2

    .line 89
    .line 90
    if-eqz p2, :cond_1

    .line 91
    .line 92
    const-string p0, "CXCP"

    .line 93
    .line 94
    invoke-static {p1}, Lbq2;->a(I)Ljava/lang/String;

    .line 95
    .line 96
    .line 97
    move-result-object p1

    .line 98
    new-instance v0, Ljava/lang/StringBuilder;

    .line 99
    .line 100
    invoke-direct {v0, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 101
    .line 102
    .line 103
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 104
    .line 105
    .line 106
    const-string p1, " with "

    .line 107
    .line 108
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 109
    .line 110
    .line 111
    invoke-virtual {v0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 112
    .line 113
    .line 114
    const-string p1, " after close!"

    .line 115
    .line 116
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 117
    .line 118
    .line 119
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 120
    .line 121
    .line 122
    move-result-object p1

    .line 123
    invoke-static {p0, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 124
    .line 125
    .line 126
    :cond_1
    monitor-exit v4

    .line 127
    goto/16 :goto_3

    .line 128
    .line 129
    :cond_2
    :try_start_1
    const-string v3, "CXCP"

    .line 130
    .line 131
    if-eqz p2, :cond_3

    .line 132
    .line 133
    invoke-static {p1}, Lbq2;->a(I)Ljava/lang/String;

    .line 134
    .line 135
    .line 136
    move-result-object v1

    .line 137
    new-instance v5, Ljava/lang/StringBuilder;

    .line 138
    .line 139
    invoke-direct {v5, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 140
    .line 141
    .line 142
    invoke-virtual {v5, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 143
    .line 144
    .line 145
    const-string v1, " with "

    .line 146
    .line 147
    invoke-virtual {v5, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 148
    .line 149
    .line 150
    invoke-virtual {v5, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 151
    .line 152
    .line 153
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 154
    .line 155
    .line 156
    move-result-object v1

    .line 157
    goto :goto_0

    .line 158
    :cond_3
    invoke-static {p1}, Lbq2;->a(I)Ljava/lang/String;

    .line 159
    .line 160
    .line 161
    move-result-object v2

    .line 162
    invoke-virtual {v1, v2}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 163
    .line 164
    .line 165
    move-result-object v1

    .line 166
    :goto_0
    invoke-static {v3, v1}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 167
    .line 168
    .line 169
    iget-object v1, p0, Lus2;->b0:Ljava/util/LinkedHashMap;

    .line 170
    .line 171
    if-nez p2, :cond_4

    .line 172
    .line 173
    new-instance p2, Lbq2;

    .line 174
    .line 175
    invoke-direct {p2, p1}, Lbq2;-><init>(I)V

    .line 176
    .line 177
    .line 178
    invoke-interface {v1, p2}, Ljava/util/Map;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 179
    .line 180
    .line 181
    move-result-object p1

    .line 182
    check-cast p1, Landroid/view/Surface;

    .line 183
    .line 184
    iget-boolean p2, p0, Lus2;->d0:Z

    .line 185
    .line 186
    if-eqz p2, :cond_6

    .line 187
    .line 188
    if-eqz p1, :cond_6

    .line 189
    .line 190
    iget-object p2, p0, Lus2;->c0:Ljava/util/LinkedHashMap;

    .line 191
    .line 192
    invoke-interface {p2, p1}, Ljava/util/Map;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 193
    .line 194
    .line 195
    move-result-object p1

    .line 196
    check-cast p1, Ljava/lang/AutoCloseable;

    .line 197
    .line 198
    goto :goto_1

    .line 199
    :cond_4
    new-instance v2, Lbq2;

    .line 200
    .line 201
    invoke-direct {v2, p1}, Lbq2;-><init>(I)V

    .line 202
    .line 203
    .line 204
    invoke-virtual {v1, v2}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 205
    .line 206
    .line 207
    move-result-object v1

    .line 208
    check-cast v1, Landroid/view/Surface;

    .line 209
    .line 210
    iget-object v2, p0, Lus2;->b0:Ljava/util/LinkedHashMap;

    .line 211
    .line 212
    new-instance v3, Lbq2;

    .line 213
    .line 214
    invoke-direct {v3, p1}, Lbq2;-><init>(I)V

    .line 215
    .line 216
    .line 217
    invoke-interface {v2, v3, p2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 218
    .line 219
    .line 220
    iget-boolean p1, p0, Lus2;->d0:Z

    .line 221
    .line 222
    if-eqz p1, :cond_6

    .line 223
    .line 224
    invoke-static {v1, p2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 225
    .line 226
    .line 227
    move-result p1

    .line 228
    if-nez p1, :cond_6

    .line 229
    .line 230
    iget-object p1, p0, Lus2;->c0:Ljava/util/LinkedHashMap;

    .line 231
    .line 232
    invoke-interface {p1, p2}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 233
    .line 234
    .line 235
    move-result p1

    .line 236
    if-nez p1, :cond_5

    .line 237
    .line 238
    iget-object p1, p0, Lus2;->c0:Ljava/util/LinkedHashMap;

    .line 239
    .line 240
    invoke-static {p1}, Lc03;->b(Ljava/lang/Object;)Ljava/util/Map;

    .line 241
    .line 242
    .line 243
    move-result-object p1

    .line 244
    invoke-interface {p1, v1}, Ljava/util/Map;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 245
    .line 246
    .line 247
    move-result-object p1

    .line 248
    check-cast p1, Ljava/lang/AutoCloseable;

    .line 249
    .line 250
    iget-object v0, p0, Lus2;->Y:Lbw;

    .line 251
    .line 252
    invoke-virtual {v0, p2}, Lbw;->a(Landroid/view/Surface;)Law;

    .line 253
    .line 254
    .line 255
    move-result-object v0

    .line 256
    iget-object v1, p0, Lus2;->c0:Ljava/util/LinkedHashMap;

    .line 257
    .line 258
    invoke-interface {v1, p2, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 259
    .line 260
    .line 261
    goto :goto_1

    .line 262
    :cond_5
    new-instance p0, Ljava/lang/StringBuilder;

    .line 263
    .line 264
    invoke-direct {p0, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 265
    .line 266
    .line 267
    invoke-virtual {p0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 268
    .line 269
    .line 270
    const-string p1, ") is already in use!"

    .line 271
    .line 272
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 273
    .line 274
    .line 275
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 276
    .line 277
    .line 278
    move-result-object p0

    .line 279
    new-instance p1, Ljava/lang/IllegalStateException;

    .line 280
    .line 281
    invoke-virtual {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 282
    .line 283
    .line 284
    move-result-object p0

    .line 285
    invoke-direct {p1, p0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 286
    .line 287
    .line 288
    throw p1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 289
    :cond_6
    const/4 p1, 0x0

    .line 290
    :goto_1
    monitor-exit v4

    .line 291
    invoke-virtual {p0}, Lus2;->d()V

    .line 292
    .line 293
    .line 294
    if-eqz p1, :cond_e

    .line 295
    .line 296
    instance-of p0, p1, Ljava/lang/AutoCloseable;

    .line 297
    .line 298
    if-eqz p0, :cond_7

    .line 299
    .line 300
    invoke-interface {p1}, Ljava/lang/AutoCloseable;->close()V

    .line 301
    .line 302
    .line 303
    goto :goto_3

    .line 304
    :cond_7
    instance-of p0, p1, Ljava/util/concurrent/ExecutorService;

    .line 305
    .line 306
    if-eqz p0, :cond_a

    .line 307
    .line 308
    check-cast p1, Ljava/util/concurrent/ExecutorService;

    .line 309
    .line 310
    invoke-static {}, Ljava/util/concurrent/ForkJoinPool;->commonPool()Ljava/util/concurrent/ForkJoinPool;

    .line 311
    .line 312
    .line 313
    move-result-object p0

    .line 314
    if-eq p1, p0, :cond_e

    .line 315
    .line 316
    invoke-interface {p1}, Ljava/util/concurrent/ExecutorService;->isTerminated()Z

    .line 317
    .line 318
    .line 319
    move-result p0

    .line 320
    if-nez p0, :cond_e

    .line 321
    .line 322
    invoke-interface {p1}, Ljava/util/concurrent/ExecutorService;->shutdown()V

    .line 323
    .line 324
    .line 325
    const/4 p2, 0x0

    .line 326
    :cond_8
    :goto_2
    if-nez p0, :cond_9

    .line 327
    .line 328
    :try_start_2
    sget-object v0, Ljava/util/concurrent/TimeUnit;->DAYS:Ljava/util/concurrent/TimeUnit;

    .line 329
    .line 330
    const-wide/16 v1, 0x1

    .line 331
    .line 332
    invoke-interface {p1, v1, v2, v0}, Ljava/util/concurrent/ExecutorService;->awaitTermination(JLjava/util/concurrent/TimeUnit;)Z

    .line 333
    .line 334
    .line 335
    move-result p0
    :try_end_2
    .catch Ljava/lang/InterruptedException; {:try_start_2 .. :try_end_2} :catch_0

    .line 336
    goto :goto_2

    .line 337
    :catch_0
    if-nez p2, :cond_8

    .line 338
    .line 339
    invoke-interface {p1}, Ljava/util/concurrent/ExecutorService;->shutdownNow()Ljava/util/List;

    .line 340
    .line 341
    .line 342
    const/4 p2, 0x1

    .line 343
    goto :goto_2

    .line 344
    :cond_9
    if-eqz p2, :cond_e

    .line 345
    .line 346
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 347
    .line 348
    .line 349
    move-result-object p0

    .line 350
    invoke-virtual {p0}, Ljava/lang/Thread;->interrupt()V

    .line 351
    .line 352
    .line 353
    goto :goto_3

    .line 354
    :cond_a
    instance-of p0, p1, Landroid/content/res/TypedArray;

    .line 355
    .line 356
    if-eqz p0, :cond_b

    .line 357
    .line 358
    check-cast p1, Landroid/content/res/TypedArray;

    .line 359
    .line 360
    invoke-virtual {p1}, Landroid/content/res/TypedArray;->recycle()V

    .line 361
    .line 362
    .line 363
    goto :goto_3

    .line 364
    :cond_b
    instance-of p0, p1, Landroid/media/MediaMetadataRetriever;

    .line 365
    .line 366
    if-eqz p0, :cond_c

    .line 367
    .line 368
    check-cast p1, Landroid/media/MediaMetadataRetriever;

    .line 369
    .line 370
    invoke-virtual {p1}, Landroid/media/MediaMetadataRetriever;->release()V

    .line 371
    .line 372
    .line 373
    goto :goto_3

    .line 374
    :cond_c
    instance-of p0, p1, Landroid/media/MediaDrm;

    .line 375
    .line 376
    if-eqz p0, :cond_d

    .line 377
    .line 378
    check-cast p1, Landroid/media/MediaDrm;

    .line 379
    .line 380
    invoke-virtual {p1}, Landroid/media/MediaDrm;->release()V

    .line 381
    .line 382
    .line 383
    goto :goto_3

    .line 384
    :cond_d
    invoke-static {}, Lp42;->a()V

    .line 385
    .line 386
    .line 387
    return-void

    .line 388
    :cond_e
    :goto_3
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 389
    .line 390
    .line 391
    return-void

    .line 392
    :catchall_0
    move-exception p0

    .line 393
    monitor-exit v4

    .line 394
    throw p0

    .line 395
    :cond_f
    invoke-static {p1}, Lbq2;->a(I)Ljava/lang/String;

    .line 396
    .line 397
    .line 398
    move-result-object p2

    .line 399
    iget-object p0, p0, Lus2;->Z:Lxo1;

    .line 400
    .line 401
    new-instance v0, Lbq2;

    .line 402
    .line 403
    invoke-direct {v0, p1}, Lbq2;-><init>(I)V

    .line 404
    .line 405
    .line 406
    invoke-virtual {p0, v0}, Lxo1;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 407
    .line 408
    .line 409
    move-result-object p0

    .line 410
    const-string p1, "Cannot configure surface for "

    .line 411
    .line 412
    const-string v0, ", it is permanently assigned to "

    .line 413
    .line 414
    invoke-static {p1, p2, v0, p0}, Lkk;->i(Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)V

    .line 415
    .line 416
    .line 417
    return-void
.end method

.method public final toString()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lrs;->e0:Lps;

    .line 2
    .line 3
    iget-object p0, p0, Lps;->a:Ljava/lang/String;

    .line 4
    .line 5
    return-object p0
.end method
