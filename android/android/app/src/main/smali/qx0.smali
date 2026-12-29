.class public final Lqx0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lfd2;


# instance fields
.field public final W:Laq2;

.field public final X:Lnx0;

.field public final Y:Loq1;

.field public final Z:Lgu;

.field public final a0:Lot;

.field public final b0:Lxo1;

.field public final c0:Ljava/util/concurrent/CopyOnWriteArrayList;

.field public final d0:Lxb;

.field public final e0:Lwb;

.field public final f0:Lwb;

.field public final g0:I


# direct methods
.method public constructor <init>(Laq2;Lnx0;Loq1;Lgu;Lot;)V
    .locals 3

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
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 17
    .line 18
    .line 19
    iput-object p1, p0, Lqx0;->W:Laq2;

    .line 20
    .line 21
    iput-object p2, p0, Lqx0;->X:Lnx0;

    .line 22
    .line 23
    iput-object p3, p0, Lqx0;->Y:Loq1;

    .line 24
    .line 25
    iput-object p4, p0, Lqx0;->Z:Lgu;

    .line 26
    .line 27
    iput-object p5, p0, Lqx0;->a0:Lot;

    .line 28
    .line 29
    new-instance p2, Lxo1;

    .line 30
    .line 31
    invoke-direct {p2}, Lxo1;-><init>()V

    .line 32
    .line 33
    .line 34
    iget-object p1, p1, Laq2;->d0:Ljava/util/ArrayList;

    .line 35
    .line 36
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 37
    .line 38
    .line 39
    move-result p3

    .line 40
    const/4 p4, 0x0

    .line 41
    move p5, p4

    .line 42
    :goto_0
    if-ge p5, p3, :cond_0

    .line 43
    .line 44
    invoke-virtual {p1, p5}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    move-result-object v0

    .line 48
    add-int/lit8 p5, p5, 0x1

    .line 49
    .line 50
    check-cast v0, Lxv;

    .line 51
    .line 52
    iget-object v1, p0, Lqx0;->W:Laq2;

    .line 53
    .line 54
    iget v0, v0, Lxv;->a:I

    .line 55
    .line 56
    iget-object v1, v1, Laq2;->b0:Lxo1;

    .line 57
    .line 58
    new-instance v2, Lbq2;

    .line 59
    .line 60
    invoke-direct {v2, v0}, Lbq2;-><init>(I)V

    .line 61
    .line 62
    .line 63
    invoke-virtual {v1, v2}, Lxo1;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 64
    .line 65
    .line 66
    move-result-object v0

    .line 67
    check-cast v0, Lfd1;

    .line 68
    .line 69
    goto :goto_0

    .line 70
    :cond_0
    invoke-virtual {p2}, Lxo1;->c()Lxo1;

    .line 71
    .line 72
    .line 73
    move-result-object p1

    .line 74
    iput-object p1, p0, Lqx0;->b0:Lxo1;

    .line 75
    .line 76
    new-instance p1, Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 77
    .line 78
    invoke-direct {p1}, Ljava/util/concurrent/CopyOnWriteArrayList;-><init>()V

    .line 79
    .line 80
    .line 81
    iput-object p1, p0, Lqx0;->c0:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 82
    .line 83
    invoke-static {}, Lfv3;->c()Lxb;

    .line 84
    .line 85
    .line 86
    move-result-object p1

    .line 87
    iput-object p1, p0, Lqx0;->d0:Lxb;

    .line 88
    .line 89
    invoke-static {p4}, Lfv3;->b(I)Lwb;

    .line 90
    .line 91
    .line 92
    move-result-object p1

    .line 93
    iput-object p1, p0, Lqx0;->e0:Lwb;

    .line 94
    .line 95
    invoke-static {p4}, Lfv3;->b(I)Lwb;

    .line 96
    .line 97
    .line 98
    move-result-object p1

    .line 99
    iput-object p1, p0, Lqx0;->f0:Lwb;

    .line 100
    .line 101
    iget-object p1, p0, Lqx0;->a0:Lot;

    .line 102
    .line 103
    sget-object p2, Landroid/hardware/camera2/CameraCharacteristics;->REQUEST_PIPELINE_MAX_DEPTH:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 104
    .line 105
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 106
    .line 107
    .line 108
    check-cast p1, Lio;

    .line 109
    .line 110
    invoke-virtual {p1, p2}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 111
    .line 112
    .line 113
    move-result-object p1

    .line 114
    check-cast p1, Ljava/lang/Byte;

    .line 115
    .line 116
    const/4 p2, 0x2

    .line 117
    if-eqz p1, :cond_1

    .line 118
    .line 119
    invoke-virtual {p1}, Ljava/lang/Byte;->byteValue()B

    .line 120
    .line 121
    .line 122
    move-result p1

    .line 123
    const/16 p3, 0x8

    .line 124
    .line 125
    invoke-static {p1, p2, p3}, Lhw3;->c(III)I

    .line 126
    .line 127
    .line 128
    move-result p2

    .line 129
    :cond_1
    iput p2, p0, Lqx0;->g0:I

    .line 130
    .line 131
    return-void
.end method


# virtual methods
.method public final p(Ltd2;JJ)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lqx0;->Z:Lgu;

    .line 5
    .line 6
    iget-object p0, p0, Lgu;->d:Lkl;

    .line 7
    .line 8
    sget-object p1, Ln13;->a:Ln13;

    .line 9
    .line 10
    invoke-interface {p0, p1}, Lsj2;->g(Ljava/lang/Object;)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    return-void
.end method
