.class public final Lzs0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lp23;


# instance fields
.field public final W:Lxt;

.field public final X:Loo2;

.field public final Y:Ly33;

.field public final Z:Lly2;

.field public final a0:La43;

.field public b0:Lv23;

.field public volatile c0:I

.field public volatile d0:Lyb1;

.field public e0:Lp30;


# direct methods
.method public constructor <init>(Lxt;Loo2;Ly33;Lly2;La43;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object p1, p0, Lzs0;->W:Lxt;

    .line 17
    .line 18
    iput-object p2, p0, Lzs0;->X:Loo2;

    .line 19
    .line 20
    iput-object p3, p0, Lzs0;->Y:Ly33;

    .line 21
    .line 22
    iput-object p4, p0, Lzs0;->Z:Lly2;

    .line 23
    .line 24
    iput-object p5, p0, Lzs0;->a0:La43;

    .line 25
    .line 26
    const/4 p1, 0x2

    .line 27
    iput p1, p0, Lzs0;->c0:I

    .line 28
    .line 29
    sget-object p0, Ln13;->a:Ln13;

    .line 30
    .line 31
    invoke-static {p0}, Lhy3;->a(Ljava/lang/Object;)Lp30;

    .line 32
    .line 33
    .line 34
    return-void
.end method


# virtual methods
.method public final a(JLs60;)Ljava/lang/Object;
    .locals 10

    .line 1
    instance-of v0, p3, Lts0;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p3

    .line 6
    check-cast v0, Lts0;

    .line 7
    .line 8
    iget v1, v0, Lts0;->a0:I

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
    iput v1, v0, Lts0;->a0:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lts0;

    .line 21
    .line 22
    invoke-direct {v0, p0, p3}, Lts0;-><init>(Lzs0;Ls60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p3, v0, Lts0;->Y:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lts0;->a0:I

    .line 28
    .line 29
    const/4 v2, 0x1

    .line 30
    const/4 v3, 0x0

    .line 31
    if-eqz v1, :cond_2

    .line 32
    .line 33
    if-ne v1, v2, :cond_1

    .line 34
    .line 35
    iget-short p1, v0, Lts0;->W:S

    .line 36
    .line 37
    int-to-long p1, p1

    .line 38
    iget-object v0, v0, Lts0;->X:Lp30;

    .line 39
    .line 40
    invoke-static {p3}, Lpw3;->c(Ljava/lang/Object;)V

    .line 41
    .line 42
    .line 43
    move-object v7, p0

    .line 44
    goto :goto_1

    .line 45
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 46
    .line 47
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    return-object v3

    .line 51
    :cond_2
    invoke-static {p3}, Lpw3;->c(Ljava/lang/Object;)V

    .line 52
    .line 53
    .line 54
    new-instance p3, Lp30;

    .line 55
    .line 56
    invoke-direct {p3}, Lp30;-><init>()V

    .line 57
    .line 58
    .line 59
    new-instance v8, Lb70;

    .line 60
    .line 61
    const/16 v1, 0xa

    .line 62
    .line 63
    invoke-direct {v8, p3, v1}, Lb70;-><init>(Ljava/lang/Object;B)V

    .line 64
    .line 65
    .line 66
    sget-object v1, Lhg0;->a:Lec0;

    .line 67
    .line 68
    sget-object v1, Lqo1;->a:Lu21;

    .line 69
    .line 70
    new-instance v4, Lus0;

    .line 71
    .line 72
    const/4 v9, 0x0

    .line 73
    move-object v7, p0

    .line 74
    move-wide v5, p1

    .line 75
    invoke-direct/range {v4 .. v9}, Lus0;-><init>(JLzs0;Lb70;Lq60;)V

    .line 76
    .line 77
    .line 78
    iput-object p3, v0, Lts0;->X:Lp30;

    .line 79
    .line 80
    long-to-int p0, v5

    .line 81
    iput-short p0, v0, Lts0;->W:S

    .line 82
    .line 83
    iput v2, v0, Lts0;->a0:I

    .line 84
    .line 85
    invoke-static {v1, v4, v0}, Lwv3;->d(Lg70;Lkotlin/jvm/functions/Function2;Lq60;)Ljava/lang/Object;

    .line 86
    .line 87
    .line 88
    move-result-object p0

    .line 89
    sget-object p1, Lq70;->W:Lq70;

    .line 90
    .line 91
    if-ne p0, p1, :cond_3

    .line 92
    .line 93
    return-object p1

    .line 94
    :cond_3
    move-object v0, p3

    .line 95
    move-wide p1, v5

    .line 96
    :goto_1
    iget-object p0, v7, Lzs0;->Y:Ly33;

    .line 97
    .line 98
    iget-object p0, p0, Ly33;->a:Ln60;

    .line 99
    .line 100
    new-instance p3, Lvs0;

    .line 101
    .line 102
    invoke-direct {p3, v0, p1, p2, v3}, Lvs0;-><init>(Lp30;JLq60;)V

    .line 103
    .line 104
    .line 105
    const/4 p1, 0x3

    .line 106
    invoke-static {p0, v3, p3, p1}, Lwv3;->a(Lp70;Lg70;Lkotlin/jvm/functions/Function2;I)Lbd0;

    .line 107
    .line 108
    .line 109
    move-result-object p0

    .line 110
    return-object p0
.end method

.method public final b(Lv23;)V
    .locals 1

    .line 1
    iput-object p1, p0, Lzs0;->b0:Lv23;

    .line 2
    .line 3
    iget p1, p0, Lzs0;->c0:I

    .line 4
    .line 5
    const/4 v0, 0x0

    .line 6
    invoke-virtual {p0, p1, v0}, Lzs0;->d(IZ)Lp30;

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final c(Ls60;)Ljava/lang/Object;
    .locals 5

    .line 1
    instance-of v0, p1, Lws0;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p1

    .line 6
    check-cast v0, Lws0;

    .line 7
    .line 8
    iget v1, v0, Lws0;->Z:I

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
    iput v1, v0, Lws0;->Z:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lws0;

    .line 21
    .line 22
    invoke-direct {v0, p0, p1}, Lws0;-><init>(Lzs0;Ls60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p1, v0, Lws0;->X:Ljava/lang/Object;

    .line 26
    .line 27
    sget-object v1, Lq70;->W:Lq70;

    .line 28
    .line 29
    iget v2, v0, Lws0;->Z:I

    .line 30
    .line 31
    const/4 v3, 0x1

    .line 32
    const-string v4, "CXCP"

    .line 33
    .line 34
    if-eqz v2, :cond_2

    .line 35
    .line 36
    if-ne v2, v3, :cond_1

    .line 37
    .line 38
    iget p0, v0, Lws0;->W:I

    .line 39
    .line 40
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 41
    .line 42
    .line 43
    goto :goto_1

    .line 44
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 45
    .line 46
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 47
    .line 48
    .line 49
    const/4 p0, 0x0

    .line 50
    return-object p0

    .line 51
    :cond_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 52
    .line 53
    .line 54
    invoke-static {v4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 55
    .line 56
    .line 57
    move-result p1

    .line 58
    if-eqz p1, :cond_3

    .line 59
    .line 60
    const-string p1, "FlashControl: Waiting for any ongoing update to be completed"

    .line 61
    .line 62
    invoke-static {v4, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 63
    .line 64
    .line 65
    :cond_3
    iget p1, p0, Lzs0;->c0:I

    .line 66
    .line 67
    iget-object p0, p0, Lzs0;->e0:Lp30;

    .line 68
    .line 69
    if-nez p0, :cond_4

    .line 70
    .line 71
    sget-object p0, Ln13;->a:Ln13;

    .line 72
    .line 73
    invoke-static {p0}, Lhy3;->a(Ljava/lang/Object;)Lp30;

    .line 74
    .line 75
    .line 76
    move-result-object p0

    .line 77
    :cond_4
    iput p1, v0, Lws0;->W:I

    .line 78
    .line 79
    iput v3, v0, Lws0;->Z:I

    .line 80
    .line 81
    invoke-virtual {p0, v0}, Loh1;->p(Lq60;)Ljava/lang/Object;

    .line 82
    .line 83
    .line 84
    move-result-object p0

    .line 85
    if-ne p0, v1, :cond_5

    .line 86
    .line 87
    return-object v1

    .line 88
    :cond_5
    move p0, p1

    .line 89
    :goto_1
    invoke-static {v4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 90
    .line 91
    .line 92
    move-result p1

    .line 93
    if-eqz p1, :cond_6

    .line 94
    .line 95
    new-instance p1, Ljava/lang/StringBuilder;

    .line 96
    .line 97
    const-string v0, "awaitFlashModeUpdate: initialFlashMode = "

    .line 98
    .line 99
    invoke-direct {p1, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 100
    .line 101
    .line 102
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 103
    .line 104
    .line 105
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 106
    .line 107
    .line 108
    move-result-object p1

    .line 109
    invoke-static {v4, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 110
    .line 111
    .line 112
    :cond_6
    new-instance p1, Ljava/lang/Integer;

    .line 113
    .line 114
    invoke-direct {p1, p0}, Ljava/lang/Integer;-><init>(I)V

    .line 115
    .line 116
    .line 117
    return-object p1
.end method

.method public final d(IZ)Lp30;
    .locals 4

    .line 1
    const-string v0, "CXCP"

    .line 2
    .line 3
    invoke-static {v0}, Lzi3;->f(Ljava/lang/String;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    const-string v0, "CXCP"

    .line 10
    .line 11
    iget-object v1, p0, Lzs0;->b0:Lv23;

    .line 12
    .line 13
    new-instance v2, Ljava/lang/StringBuilder;

    .line 14
    .line 15
    const-string v3, "setFlashAsync: flashMode = "

    .line 16
    .line 17
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    const-string v3, ", requestControl = "

    .line 24
    .line 25
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 29
    .line 30
    .line 31
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object v1

    .line 35
    invoke-static {v0, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 36
    .line 37
    .line 38
    :cond_0
    new-instance v0, Lp30;

    .line 39
    .line 40
    invoke-direct {v0}, Lp30;-><init>()V

    .line 41
    .line 42
    .line 43
    iget-object v1, p0, Lzs0;->b0:Lv23;

    .line 44
    .line 45
    if-eqz v1, :cond_4

    .line 46
    .line 47
    iput p1, p0, Lzs0;->c0:I

    .line 48
    .line 49
    iget-object v1, p0, Lzs0;->e0:Lp30;

    .line 50
    .line 51
    if-eqz p2, :cond_2

    .line 52
    .line 53
    if-eqz v1, :cond_1

    .line 54
    .line 55
    const-string p2, "There is a new flash mode being set or camera was closed"

    .line 56
    .line 57
    invoke-static {v1, p2}, Lc70;->q(Lp30;Ljava/lang/String;)V

    .line 58
    .line 59
    .line 60
    :cond_1
    const/4 p2, 0x0

    .line 61
    iput-object p2, p0, Lzs0;->e0:Lp30;

    .line 62
    .line 63
    goto :goto_0

    .line 64
    :cond_2
    if-eqz v1, :cond_3

    .line 65
    .line 66
    invoke-static {v0, v1}, Lpy3;->e(Lad0;Lp30;)V

    .line 67
    .line 68
    .line 69
    :cond_3
    :goto_0
    iput-object v0, p0, Lzs0;->e0:Lp30;

    .line 70
    .line 71
    iget-object p0, p0, Lzs0;->X:Loo2;

    .line 72
    .line 73
    iget-object p2, p0, Loo2;->Z:Ljava/lang/Object;

    .line 74
    .line 75
    monitor-enter p2

    .line 76
    :try_start_0
    iput p1, p0, Loo2;->d0:I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 77
    .line 78
    monitor-exit p2

    .line 79
    invoke-virtual {p0}, Loo2;->f()Lp30;

    .line 80
    .line 81
    .line 82
    move-result-object p0

    .line 83
    new-instance p1, Ldp;

    .line 84
    .line 85
    const/4 p2, 0x1

    .line 86
    invoke-direct {p1, v0, p2}, Ldp;-><init>(Lp30;B)V

    .line 87
    .line 88
    .line 89
    invoke-virtual {p0, p1}, Loh1;->D(Lkotlin/jvm/functions/Function1;)Lpg0;

    .line 90
    .line 91
    .line 92
    return-object v0

    .line 93
    :catchall_0
    move-exception p0

    .line 94
    monitor-exit p2

    .line 95
    throw p0

    .line 96
    :cond_4
    const-string p0, "Camera is not active."

    .line 97
    .line 98
    invoke-static {v0, p0}, Lc70;->q(Lp30;Ljava/lang/String;)V

    .line 99
    .line 100
    .line 101
    return-object v0
.end method

.method public final e(Ls60;)Ljava/lang/Object;
    .locals 9

    .line 1
    const-string v0, "CXCP"

    .line 2
    .line 3
    instance-of v1, p1, Lxs0;

    .line 4
    .line 5
    if-eqz v1, :cond_0

    .line 6
    .line 7
    move-object v1, p1

    .line 8
    check-cast v1, Lxs0;

    .line 9
    .line 10
    iget v2, v1, Lxs0;->a0:I

    .line 11
    .line 12
    const/high16 v3, -0x80000000

    .line 13
    .line 14
    and-int v4, v2, v3

    .line 15
    .line 16
    if-eqz v4, :cond_0

    .line 17
    .line 18
    sub-int/2addr v2, v3

    .line 19
    iput v2, v1, Lxs0;->a0:I

    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_0
    new-instance v1, Lxs0;

    .line 23
    .line 24
    invoke-direct {v1, p0, p1}, Lxs0;-><init>(Lzs0;Ls60;)V

    .line 25
    .line 26
    .line 27
    :goto_0
    iget-object p1, v1, Lxs0;->Y:Ljava/lang/Object;

    .line 28
    .line 29
    sget-object v2, Lq70;->W:Lq70;

    .line 30
    .line 31
    iget v3, v1, Lxs0;->a0:I

    .line 32
    .line 33
    const/4 v4, 0x2

    .line 34
    const/4 v5, 0x1

    .line 35
    const/4 v6, 0x0

    .line 36
    if-eqz v3, :cond_3

    .line 37
    .line 38
    if-eq v3, v5, :cond_2

    .line 39
    .line 40
    if-ne v3, v4, :cond_1

    .line 41
    .line 42
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 43
    .line 44
    .line 45
    goto/16 :goto_4

    .line 46
    .line 47
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 48
    .line 49
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    return-object v6

    .line 53
    :cond_2
    iget-object v3, v1, Lxs0;->X:Ljava/util/ArrayList;

    .line 54
    .line 55
    iget-object v7, v1, Lxs0;->W:Ljava/util/ArrayList;

    .line 56
    .line 57
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 58
    .line 59
    .line 60
    goto :goto_1

    .line 61
    :cond_3
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 62
    .line 63
    .line 64
    new-instance v3, Ljava/util/ArrayList;

    .line 65
    .line 66
    invoke-direct {v3}, Ljava/util/ArrayList;-><init>()V

    .line 67
    .line 68
    .line 69
    iput-object v3, v1, Lxs0;->W:Ljava/util/ArrayList;

    .line 70
    .line 71
    iput-object v3, v1, Lxs0;->X:Ljava/util/ArrayList;

    .line 72
    .line 73
    iput v5, v1, Lxs0;->a0:I

    .line 74
    .line 75
    const-wide/16 v7, 0xbb8

    .line 76
    .line 77
    invoke-virtual {p0, v7, v8, v1}, Lzs0;->a(JLs60;)Ljava/lang/Object;

    .line 78
    .line 79
    .line 80
    move-result-object p1

    .line 81
    if-eq p1, v2, :cond_c

    .line 82
    .line 83
    move-object v7, v3

    .line 84
    :goto_1
    invoke-interface {v3, p1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 85
    .line 86
    .line 87
    iget-object p1, p0, Lzs0;->W:Lxt;

    .line 88
    .line 89
    iget-object p1, p1, Lxt;->b:Lot;

    .line 90
    .line 91
    invoke-static {p1}, Lwk2;->f(Lot;)Z

    .line 92
    .line 93
    .line 94
    move-result p1

    .line 95
    invoke-static {v0}, Lzi3;->f(Ljava/lang/String;)Z

    .line 96
    .line 97
    .line 98
    move-result v3

    .line 99
    if-eqz v3, :cond_4

    .line 100
    .line 101
    new-instance v3, Ljava/lang/StringBuilder;

    .line 102
    .line 103
    const-string v8, "setExternalFlashAeModeAsync: isExternalFlashAeModeSupported = "

    .line 104
    .line 105
    invoke-direct {v3, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 106
    .line 107
    .line 108
    invoke-virtual {v3, p1}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 109
    .line 110
    .line 111
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 112
    .line 113
    .line 114
    move-result-object v3

    .line 115
    invoke-static {v0, v3}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 116
    .line 117
    .line 118
    :cond_4
    if-nez p1, :cond_5

    .line 119
    .line 120
    move-object p1, v6

    .line 121
    goto :goto_2

    .line 122
    :cond_5
    iget-object p1, p0, Lzs0;->X:Loo2;

    .line 123
    .line 124
    iget-object v3, p1, Loo2;->Z:Ljava/lang/Object;

    .line 125
    .line 126
    monitor-enter v3

    .line 127
    :try_start_0
    iput-boolean v5, p1, Loo2;->f0:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 128
    .line 129
    monitor-exit v3

    .line 130
    invoke-virtual {p1}, Loo2;->f()Lp30;

    .line 131
    .line 132
    .line 133
    move-result-object p1

    .line 134
    invoke-static {v0}, Lzi3;->f(Ljava/lang/String;)Z

    .line 135
    .line 136
    .line 137
    move-result v3

    .line 138
    if-eqz v3, :cond_6

    .line 139
    .line 140
    const-string v3, "setExternalFlashAeModeAsync: need to wait for state3AControl.updateSignal"

    .line 141
    .line 142
    invoke-static {v0, v3}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 143
    .line 144
    .line 145
    :cond_6
    new-instance v3, Lp2;

    .line 146
    .line 147
    const/16 v5, 0x11

    .line 148
    .line 149
    invoke-direct {v3, v5}, Lp2;-><init>(B)V

    .line 150
    .line 151
    .line 152
    invoke-virtual {p1, v3}, Loh1;->D(Lkotlin/jvm/functions/Function1;)Lpg0;

    .line 153
    .line 154
    .line 155
    :goto_2
    if-eqz p1, :cond_7

    .line 156
    .line 157
    invoke-interface {v7, p1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 158
    .line 159
    .line 160
    :cond_7
    iget-object p1, p0, Lzs0;->a0:La43;

    .line 161
    .line 162
    invoke-interface {p1}, La43;->k()Z

    .line 163
    .line 164
    .line 165
    move-result p1

    .line 166
    invoke-static {v0}, Lzi3;->f(Ljava/lang/String;)Z

    .line 167
    .line 168
    .line 169
    move-result v3

    .line 170
    if-eqz v3, :cond_8

    .line 171
    .line 172
    new-instance v3, Ljava/lang/StringBuilder;

    .line 173
    .line 174
    const-string v5, "setTorchIfRequired: shouldUseFlashModeTorch = "

    .line 175
    .line 176
    invoke-direct {v3, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 177
    .line 178
    .line 179
    invoke-virtual {v3, p1}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 180
    .line 181
    .line 182
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 183
    .line 184
    .line 185
    move-result-object v3

    .line 186
    invoke-static {v0, v3}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 187
    .line 188
    .line 189
    :cond_8
    if-nez p1, :cond_9

    .line 190
    .line 191
    move-object p0, v6

    .line 192
    goto :goto_3

    .line 193
    :cond_9
    iget-object p0, p0, Lzs0;->Z:Lly2;

    .line 194
    .line 195
    invoke-static {p0, v4, v4}, Lly2;->d(Lly2;II)Lp30;

    .line 196
    .line 197
    .line 198
    move-result-object p0

    .line 199
    invoke-static {v0}, Lzi3;->f(Ljava/lang/String;)Z

    .line 200
    .line 201
    .line 202
    move-result p1

    .line 203
    if-eqz p1, :cond_a

    .line 204
    .line 205
    const-string p1, "setTorchIfRequired: need to wait for torch control to be completed"

    .line 206
    .line 207
    invoke-static {v0, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 208
    .line 209
    .line 210
    :cond_a
    new-instance p1, Lp2;

    .line 211
    .line 212
    const/16 v0, 0x10

    .line 213
    .line 214
    invoke-direct {p1, v0}, Lp2;-><init>(B)V

    .line 215
    .line 216
    .line 217
    invoke-virtual {p0, p1}, Loh1;->D(Lkotlin/jvm/functions/Function1;)Lpg0;

    .line 218
    .line 219
    .line 220
    :goto_3
    if-eqz p0, :cond_b

    .line 221
    .line 222
    invoke-interface {v7, p0}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 223
    .line 224
    .line 225
    :cond_b
    iput-object v6, v1, Lxs0;->W:Ljava/util/ArrayList;

    .line 226
    .line 227
    iput-object v6, v1, Lxs0;->X:Ljava/util/ArrayList;

    .line 228
    .line 229
    iput v4, v1, Lxs0;->a0:I

    .line 230
    .line 231
    invoke-static {v7, v1}, Llv3;->a(Ljava/util/Collection;Ls60;)Ljava/lang/Object;

    .line 232
    .line 233
    .line 234
    move-result-object p0

    .line 235
    if-ne p0, v2, :cond_d

    .line 236
    .line 237
    :cond_c
    return-object v2

    .line 238
    :cond_d
    :goto_4
    sget-object p0, Ln13;->a:Ln13;

    .line 239
    .line 240
    return-object p0

    .line 241
    :catchall_0
    move-exception p0

    .line 242
    monitor-exit v3

    .line 243
    throw p0
.end method

.method public final f(Ls60;)Ljava/lang/Object;
    .locals 6

    .line 1
    instance-of v0, p1, Lys0;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p1

    .line 6
    check-cast v0, Lys0;

    .line 7
    .line 8
    iget v1, v0, Lys0;->Y:I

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
    iput v1, v0, Lys0;->Y:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lys0;

    .line 21
    .line 22
    invoke-direct {v0, p0, p1}, Lys0;-><init>(Lzs0;Ls60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p1, v0, Lys0;->W:Ljava/lang/Object;

    .line 26
    .line 27
    sget-object v1, Lq70;->W:Lq70;

    .line 28
    .line 29
    iget v2, v0, Lys0;->Y:I

    .line 30
    .line 31
    const/4 v3, 0x0

    .line 32
    const/4 v4, 0x1

    .line 33
    if-eqz v2, :cond_2

    .line 34
    .line 35
    if-ne v2, v4, :cond_1

    .line 36
    .line 37
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 38
    .line 39
    .line 40
    goto :goto_1

    .line 41
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 42
    .line 43
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 44
    .line 45
    .line 46
    return-object v3

    .line 47
    :cond_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 48
    .line 49
    .line 50
    sget-object p1, Lhg0;->a:Lec0;

    .line 51
    .line 52
    sget-object p1, Lqo1;->a:Lu21;

    .line 53
    .line 54
    new-instance v2, Ldq;

    .line 55
    .line 56
    const/4 v5, 0x3

    .line 57
    invoke-direct {v2, p0, v3, v5}, Ldq;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 58
    .line 59
    .line 60
    iput v4, v0, Lys0;->Y:I

    .line 61
    .line 62
    invoke-static {p1, v2, v0}, Lwv3;->d(Lg70;Lkotlin/jvm/functions/Function2;Lq60;)Ljava/lang/Object;

    .line 63
    .line 64
    .line 65
    move-result-object p1

    .line 66
    if-ne p1, v1, :cond_3

    .line 67
    .line 68
    return-object v1

    .line 69
    :cond_3
    :goto_1
    iget-object p1, p0, Lzs0;->W:Lxt;

    .line 70
    .line 71
    iget-object p1, p1, Lxt;->b:Lot;

    .line 72
    .line 73
    invoke-static {p1}, Lwk2;->f(Lot;)Z

    .line 74
    .line 75
    .line 76
    move-result p1

    .line 77
    const/4 v0, 0x0

    .line 78
    if-eqz p1, :cond_4

    .line 79
    .line 80
    iget-object p1, p0, Lzs0;->X:Loo2;

    .line 81
    .line 82
    iget-object v1, p1, Loo2;->Z:Ljava/lang/Object;

    .line 83
    .line 84
    monitor-enter v1

    .line 85
    :try_start_0
    iput-boolean v0, p1, Loo2;->f0:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 86
    .line 87
    monitor-exit v1

    .line 88
    invoke-virtual {p1}, Loo2;->f()Lp30;

    .line 89
    .line 90
    .line 91
    goto :goto_2

    .line 92
    :catchall_0
    move-exception p0

    .line 93
    monitor-exit v1

    .line 94
    throw p0

    .line 95
    :cond_4
    :goto_2
    iget-object p1, p0, Lzs0;->a0:La43;

    .line 96
    .line 97
    invoke-interface {p1}, La43;->k()Z

    .line 98
    .line 99
    .line 100
    move-result p1

    .line 101
    if-eqz p1, :cond_5

    .line 102
    .line 103
    iget-object p0, p0, Lzs0;->Z:Lly2;

    .line 104
    .line 105
    const/4 p1, 0x2

    .line 106
    invoke-static {p0, v0, p1}, Lly2;->d(Lly2;II)Lp30;

    .line 107
    .line 108
    .line 109
    :cond_5
    sget-object p0, Ln13;->a:Ln13;

    .line 110
    .line 111
    return-object p0
.end method

.method public final reset()V
    .locals 4

    .line 1
    const/4 v0, 0x2

    .line 2
    iput v0, p0, Lzs0;->c0:I

    .line 3
    .line 4
    const/4 v1, 0x0

    .line 5
    iput-object v1, p0, Lzs0;->d0:Lyb1;

    .line 6
    .line 7
    iget-object v2, p0, Lzs0;->e0:Lp30;

    .line 8
    .line 9
    if-eqz v2, :cond_0

    .line 10
    .line 11
    const-string v3, "There is a new flash mode being set or camera was closed"

    .line 12
    .line 13
    invoke-static {v2, v3}, Lc70;->q(Lp30;Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    :cond_0
    iput-object v1, p0, Lzs0;->e0:Lp30;

    .line 17
    .line 18
    const/4 v1, 0x1

    .line 19
    invoke-virtual {p0, v0, v1}, Lzs0;->d(IZ)Lp30;

    .line 20
    .line 21
    .line 22
    return-void
.end method
