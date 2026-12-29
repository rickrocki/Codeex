.class public final Lgu;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Loq1;

.field public final b:Ln60;

.field public final c:Ljava/util/concurrent/CopyOnWriteArrayList;

.field public final d:Lkl;

.field public final e:Lwb;

.field public final f:Lyb;

.field public final g:Lgo2;


# direct methods
.method public constructor <init>(Loq1;Lbx2;Ldu;Lzg1;)V
    .locals 2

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
    iput-object p1, p0, Lgu;->a:Loq1;

    .line 17
    .line 18
    new-instance p1, Lir2;

    .line 19
    .line 20
    invoke-direct {p1, p4}, Lbh1;-><init>(Lzg1;)V

    .line 21
    .line 22
    .line 23
    iget-object p2, p2, Lbx2;->e:Li70;

    .line 24
    .line 25
    new-instance p4, Ll70;

    .line 26
    .line 27
    const-string v0, "CXCP-ResourceTrimmer"

    .line 28
    .line 29
    invoke-direct {p4, v0}, Ll70;-><init>(Ljava/lang/String;)V

    .line 30
    .line 31
    .line 32
    invoke-static {p2, p4}, Lqy3;->e(Le70;Lg70;)Lg70;

    .line 33
    .line 34
    .line 35
    move-result-object p2

    .line 36
    invoke-static {p1, p2}, Lqy3;->e(Le70;Lg70;)Lg70;

    .line 37
    .line 38
    .line 39
    move-result-object p1

    .line 40
    invoke-static {p1}, Lyy3;->a(Lg70;)Ln60;

    .line 41
    .line 42
    .line 43
    move-result-object p1

    .line 44
    iput-object p1, p0, Lgu;->b:Ln60;

    .line 45
    .line 46
    new-instance p2, Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 47
    .line 48
    invoke-direct {p2}, Ljava/util/concurrent/CopyOnWriteArrayList;-><init>()V

    .line 49
    .line 50
    .line 51
    iput-object p2, p0, Lgu;->c:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 52
    .line 53
    const/4 p2, 0x6

    .line 54
    const/4 p4, -0x1

    .line 55
    const/4 v0, 0x0

    .line 56
    invoke-static {p4, v0, v0, p2}, Lsq2;->a(ILyk;Lkotlin/jvm/functions/Function1;I)Lkl;

    .line 57
    .line 58
    .line 59
    move-result-object p2

    .line 60
    iput-object p2, p0, Lgu;->d:Lkl;

    .line 61
    .line 62
    const/4 p2, 0x0

    .line 63
    invoke-static {p2}, Lfv3;->b(I)Lwb;

    .line 64
    .line 65
    .line 66
    move-result-object p2

    .line 67
    iput-object p2, p0, Lgu;->e:Lwb;

    .line 68
    .line 69
    invoke-static {v0}, Lfv3;->d(Ljava/lang/Object;)Lyb;

    .line 70
    .line 71
    .line 72
    move-result-object p2

    .line 73
    iput-object p2, p0, Lgu;->f:Lyb;

    .line 74
    .line 75
    new-instance p2, Ll70;

    .line 76
    .line 77
    const-string p4, "CXCP-ResourceTrimmer-TrimJob"

    .line 78
    .line 79
    invoke-direct {p2, p4}, Ll70;-><init>(Ljava/lang/String;)V

    .line 80
    .line 81
    .line 82
    new-instance p4, Lmn;

    .line 83
    .line 84
    const/4 v1, 0x3

    .line 85
    invoke-direct {p4, p0, v0, v1}, Lmn;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 86
    .line 87
    .line 88
    const/4 v1, 0x2

    .line 89
    invoke-static {p1, p2, v0, p4, v1}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 90
    .line 91
    .line 92
    move-result-object p1

    .line 93
    iput-object p1, p0, Lgu;->g:Lgo2;

    .line 94
    .line 95
    new-instance p1, Lm6;

    .line 96
    .line 97
    const/4 p2, 0x7

    .line 98
    invoke-direct {p1, p0, p2}, Lm6;-><init>(Ljava/lang/Object;B)V

    .line 99
    .line 100
    .line 101
    sget-object p0, Lbu;->X:Lbu;

    .line 102
    .line 103
    invoke-virtual {p3, p0, p1}, Ldu;->a(Lbu;Ljava/lang/Runnable;)V

    .line 104
    .line 105
    .line 106
    return-void
.end method
