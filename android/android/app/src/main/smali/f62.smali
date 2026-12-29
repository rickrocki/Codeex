.class public final Lf62;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:I

.field public final b:Lyf;

.field public final c:Ltl0;

.field public final d:Landroid/graphics/Rect;

.field public final e:I

.field public final f:I

.field public final g:Landroid/graphics/Matrix;

.field public final h:Lxd2;

.field public final i:Ljava/lang/String;

.field public final j:Ljava/util/ArrayList;

.field public final k:Lfn;

.field public l:I


# direct methods
.method public constructor <init>(Lgx;Lyf;Lxd2;Lfn;I)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, -0x1

    .line 5
    iput v0, p0, Lf62;->l:I

    .line 6
    .line 7
    iput p5, p0, Lf62;->a:I

    .line 8
    .line 9
    iput-object p2, p0, Lf62;->b:Lyf;

    .line 10
    .line 11
    iget-object p5, p2, Lyf;->f:Ltl0;

    .line 12
    .line 13
    iput-object p5, p0, Lf62;->c:Ltl0;

    .line 14
    .line 15
    iget p5, p2, Lyf;->j:I

    .line 16
    .line 17
    iput p5, p0, Lf62;->f:I

    .line 18
    .line 19
    iget p5, p2, Lyf;->i:I

    .line 20
    .line 21
    iput p5, p0, Lf62;->e:I

    .line 22
    .line 23
    iget-object p5, p2, Lyf;->g:Landroid/graphics/Rect;

    .line 24
    .line 25
    iput-object p5, p0, Lf62;->d:Landroid/graphics/Rect;

    .line 26
    .line 27
    iget-object p2, p2, Lyf;->h:Landroid/graphics/Matrix;

    .line 28
    .line 29
    iput-object p2, p0, Lf62;->g:Landroid/graphics/Matrix;

    .line 30
    .line 31
    iput-object p3, p0, Lf62;->h:Lxd2;

    .line 32
    .line 33
    invoke-virtual {p1}, Ljava/lang/Object;->hashCode()I

    .line 34
    .line 35
    .line 36
    move-result p2

    .line 37
    invoke-static {p2}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object p2

    .line 41
    iput-object p2, p0, Lf62;->i:Ljava/lang/String;

    .line 42
    .line 43
    new-instance p2, Ljava/util/ArrayList;

    .line 44
    .line 45
    invoke-direct {p2}, Ljava/util/ArrayList;-><init>()V

    .line 46
    .line 47
    .line 48
    iput-object p2, p0, Lf62;->j:Ljava/util/ArrayList;

    .line 49
    .line 50
    iget-object p1, p1, Lgx;->a:Ljava/util/List;

    .line 51
    .line 52
    invoke-static {p1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 53
    .line 54
    .line 55
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 56
    .line 57
    .line 58
    move-result-object p1

    .line 59
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 60
    .line 61
    .line 62
    move-result p2

    .line 63
    if-eqz p2, :cond_0

    .line 64
    .line 65
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 66
    .line 67
    .line 68
    move-result-object p2

    .line 69
    check-cast p2, Ljz;

    .line 70
    .line 71
    iget-object p3, p0, Lf62;->j:Ljava/util/ArrayList;

    .line 72
    .line 73
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 74
    .line 75
    .line 76
    const/4 p2, 0x0

    .line 77
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 78
    .line 79
    .line 80
    move-result-object p2

    .line 81
    invoke-virtual {p3, p2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 82
    .line 83
    .line 84
    goto :goto_0

    .line 85
    :cond_0
    iput-object p4, p0, Lf62;->k:Lfn;

    .line 86
    .line 87
    new-instance p1, Ljava/lang/StringBuilder;

    .line 88
    .line 89
    const-string p2, "ProcessingRequest: mRequestId = "

    .line 90
    .line 91
    invoke-direct {p1, p2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 92
    .line 93
    .line 94
    iget p2, p0, Lf62;->a:I

    .line 95
    .line 96
    invoke-virtual {p1, p2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 97
    .line 98
    .line 99
    const-string p2, ", mTagBundleKey = "

    .line 100
    .line 101
    invoke-virtual {p1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 102
    .line 103
    .line 104
    iget-object p0, p0, Lf62;->i:Ljava/lang/String;

    .line 105
    .line 106
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 107
    .line 108
    .line 109
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 110
    .line 111
    .line 112
    move-result-object p0

    .line 113
    const-string p1, "ProcessingRequest"

    .line 114
    .line 115
    invoke-static {p1, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 116
    .line 117
    .line 118
    return-void
.end method


# virtual methods
.method public final a(I)V
    .locals 3

    .line 1
    iget v0, p0, Lf62;->l:I

    .line 2
    .line 3
    if-eq v0, p1, :cond_0

    .line 4
    .line 5
    iput p1, p0, Lf62;->l:I

    .line 6
    .line 7
    invoke-static {}, Lny3;->a()V

    .line 8
    .line 9
    .line 10
    iget-object p0, p0, Lf62;->h:Lxd2;

    .line 11
    .line 12
    iget-boolean v0, p0, Lxd2;->g:Z

    .line 13
    .line 14
    if-nez v0, :cond_0

    .line 15
    .line 16
    iget-object p0, p0, Lxd2;->a:Lyf;

    .line 17
    .line 18
    iget-object v0, p0, Lyf;->c:Ljava/util/concurrent/Executor;

    .line 19
    .line 20
    new-instance v1, Lk6;

    .line 21
    .line 22
    const/16 v2, 0xb

    .line 23
    .line 24
    invoke-direct {v1, p0, p1, v2}, Lk6;-><init>(Ljava/lang/Object;IB)V

    .line 25
    .line 26
    .line 27
    invoke-interface {v0, v1}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 28
    .line 29
    .line 30
    :cond_0
    return-void
.end method
