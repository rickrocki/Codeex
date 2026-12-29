.class public final Llo;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/AutoCloseable;


# instance fields
.field public final W:Lbx2;

.field public final X:Ljava/lang/String;

.field public final Y:Landroid/hardware/camera2/CameraManager;

.field public final Z:Ln60;

.field public final a0:Lvb;

.field public final b0:Lso2;

.field public final c0:Ldb2;

.field public final d0:Lgl2;

.field public final e0:Lcb2;

.field public final f0:Lbn;

.field public final g0:Lgo2;


# direct methods
.method public constructor <init>(Ljavax/inject/Provider;Lbx2;Ljava/lang/String;Lzg1;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p2, p0, Llo;->W:Lbx2;

    .line 11
    .line 12
    iput-object p3, p0, Llo;->X:Ljava/lang/String;

    .line 13
    .line 14
    invoke-interface {p1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object p1

    .line 18
    check-cast p1, Landroid/hardware/camera2/CameraManager;

    .line 19
    .line 20
    iput-object p1, p0, Llo;->Y:Landroid/hardware/camera2/CameraManager;

    .line 21
    .line 22
    new-instance p1, Lir2;

    .line 23
    .line 24
    invoke-direct {p1, p4}, Lbh1;-><init>(Lzg1;)V

    .line 25
    .line 26
    .line 27
    iget-object p2, p2, Lbx2;->e:Li70;

    .line 28
    .line 29
    new-instance p3, Ll70;

    .line 30
    .line 31
    const-string p4, "CXCP-CameraStatusMonitor"

    .line 32
    .line 33
    invoke-direct {p3, p4}, Ll70;-><init>(Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    invoke-static {p2, p3}, Lqy3;->e(Le70;Lg70;)Lg70;

    .line 37
    .line 38
    .line 39
    move-result-object p2

    .line 40
    invoke-static {p1, p2}, Lqy3;->e(Le70;Lg70;)Lg70;

    .line 41
    .line 42
    .line 43
    move-result-object p1

    .line 44
    invoke-static {p1}, Lyy3;->a(Lg70;)Ln60;

    .line 45
    .line 46
    .line 47
    move-result-object p1

    .line 48
    iput-object p1, p0, Llo;->Z:Ln60;

    .line 49
    .line 50
    const/4 p2, 0x0

    .line 51
    invoke-static {p2}, Lfv3;->a(Z)Lvb;

    .line 52
    .line 53
    .line 54
    move-result-object p3

    .line 55
    iput-object p3, p0, Llo;->a0:Lvb;

    .line 56
    .line 57
    sget-object p3, Luv;->a:Luv;

    .line 58
    .line 59
    invoke-static {p3}, Lxi3;->a(Ljava/lang/Object;)Lso2;

    .line 60
    .line 61
    .line 62
    move-result-object p3

    .line 63
    iput-object p3, p0, Llo;->b0:Lso2;

    .line 64
    .line 65
    new-instance p4, Ldb2;

    .line 66
    .line 67
    invoke-direct {p4, p3}, Ldb2;-><init>(Lso2;)V

    .line 68
    .line 69
    .line 70
    iput-object p4, p0, Llo;->c0:Ldb2;

    .line 71
    .line 72
    sget-object p3, Lyk;->W:Lyk;

    .line 73
    .line 74
    invoke-static {p2, p2, p3}, Lvi3;->b(IILyk;)Lgl2;

    .line 75
    .line 76
    .line 77
    move-result-object p2

    .line 78
    iput-object p2, p0, Llo;->d0:Lgl2;

    .line 79
    .line 80
    new-instance p4, Lcb2;

    .line 81
    .line 82
    invoke-direct {p4, p2}, Lcb2;-><init>(Lgl2;)V

    .line 83
    .line 84
    .line 85
    iput-object p4, p0, Llo;->e0:Lcb2;

    .line 86
    .line 87
    new-instance p2, Lmn;

    .line 88
    .line 89
    const/4 p4, 0x0

    .line 90
    const/4 v0, 0x1

    .line 91
    invoke-direct {p2, p0, p4, v0}, Lmn;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 92
    .line 93
    .line 94
    new-instance v1, Lbn;

    .line 95
    .line 96
    sget-object v2, Ltk0;->W:Ltk0;

    .line 97
    .line 98
    const/4 v3, -0x2

    .line 99
    invoke-direct {v1, p2, v2, v3, p3}, Lbn;-><init>(Lkotlin/jvm/functions/Function2;Lg70;ILyk;)V

    .line 100
    .line 101
    .line 102
    iput-object v1, p0, Llo;->f0:Lbn;

    .line 103
    .line 104
    new-instance p2, Lt2;

    .line 105
    .line 106
    invoke-direct {p2, p0, p4, v0}, Lt2;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 107
    .line 108
    .line 109
    const/4 p3, 0x3

    .line 110
    invoke-static {p1, p4, p4, p2, p3}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 111
    .line 112
    .line 113
    move-result-object p1

    .line 114
    iput-object p1, p0, Llo;->g0:Lgo2;

    .line 115
    .line 116
    return-void
.end method


# virtual methods
.method public final close()V
    .locals 2

    .line 1
    iget-object v0, p0, Llo;->a0:Lvb;

    .line 2
    .line 3
    invoke-virtual {v0}, Lvb;->a()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    iget-object v0, p0, Llo;->g0:Lgo2;

    .line 10
    .line 11
    const/4 v1, 0x0

    .line 12
    invoke-virtual {v0, v1}, Loh1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 13
    .line 14
    .line 15
    iget-object p0, p0, Llo;->Z:Ln60;

    .line 16
    .line 17
    invoke-static {p0, v1}, Lyy3;->b(Lp70;Ljava/util/concurrent/CancellationException;)V

    .line 18
    .line 19
    .line 20
    :cond_0
    return-void
.end method
