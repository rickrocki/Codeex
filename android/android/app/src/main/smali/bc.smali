.class public final Lbc;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkr2;


# instance fields
.field public final W:I

.field public final X:Ljava/lang/Object;

.field public final Y:Ljava/lang/Object;

.field public final Z:Ljava/lang/Object;


# direct methods
.method public constructor <init>(ILyk;Lg70;Lit0;)V
    .locals 0

    .line 22
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 23
    iput-object p4, p0, Lbc;->X:Ljava/lang/Object;

    .line 24
    iput p1, p0, Lbc;->W:I

    .line 25
    iput-object p2, p0, Lbc;->Y:Ljava/lang/Object;

    .line 26
    iput-object p3, p0, Lbc;->Z:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Ljava/lang/String;ILsc;Lsd;Lhe;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lbc;->X:Ljava/lang/Object;

    .line 14
    .line 15
    iput p2, p0, Lbc;->W:I

    .line 16
    .line 17
    iput-object p4, p0, Lbc;->Y:Ljava/lang/Object;

    .line 18
    .line 19
    iput-object p5, p0, Lbc;->Z:Ljava/lang/Object;

    .line 20
    .line 21
    return-void
.end method


# virtual methods
.method public final get()Ljava/lang/Object;
    .locals 6

    .line 1
    iget-object v0, p0, Lbc;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lsd;

    .line 4
    .line 5
    const-string v1, "AudioEncAdPrflRslvr"

    .line 6
    .line 7
    const-string v2, "Using resolved AUDIO bitrate from AudioProfile"

    .line 8
    .line 9
    invoke-static {v1, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 10
    .line 11
    .line 12
    iget-object v1, p0, Lbc;->Z:Ljava/lang/Object;

    .line 13
    .line 14
    check-cast v1, Lhe;

    .line 15
    .line 16
    iget v2, v1, Lhe;->c:I

    .line 17
    .line 18
    iget v3, v0, Lsd;->d:I

    .line 19
    .line 20
    iget v4, v1, Lhe;->e:I

    .line 21
    .line 22
    iget v5, v0, Lsd;->c:I

    .line 23
    .line 24
    iget v1, v1, Lhe;->d:I

    .line 25
    .line 26
    invoke-static {v2, v3, v4, v5, v1}, Lgv3;->c(IIIII)I

    .line 27
    .line 28
    .line 29
    move-result v1

    .line 30
    new-instance v2, Ljy2;

    .line 31
    .line 32
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 33
    .line 34
    .line 35
    const/4 v3, -0x1

    .line 36
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 37
    .line 38
    .line 39
    move-result-object v3

    .line 40
    iput-object v3, v2, Ljy2;->X:Ljava/lang/Object;

    .line 41
    .line 42
    iget-object v3, p0, Lbc;->X:Ljava/lang/Object;

    .line 43
    .line 44
    check-cast v3, Ljava/lang/String;

    .line 45
    .line 46
    if-eqz v3, :cond_0

    .line 47
    .line 48
    iput-object v3, v2, Ljy2;->W:Ljava/lang/Object;

    .line 49
    .line 50
    iget p0, p0, Lbc;->W:I

    .line 51
    .line 52
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 53
    .line 54
    .line 55
    move-result-object p0

    .line 56
    iput-object p0, v2, Ljy2;->X:Ljava/lang/Object;

    .line 57
    .line 58
    sget-object p0, Ljx2;->W:Ljx2;

    .line 59
    .line 60
    iput-object p0, v2, Ljy2;->Y:Ljava/lang/Object;

    .line 61
    .line 62
    iget p0, v0, Lsd;->d:I

    .line 63
    .line 64
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 65
    .line 66
    .line 67
    move-result-object p0

    .line 68
    iput-object p0, v2, Ljy2;->c0:Ljava/lang/Object;

    .line 69
    .line 70
    iget p0, v0, Lsd;->b:I

    .line 71
    .line 72
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 73
    .line 74
    .line 75
    move-result-object p0

    .line 76
    iput-object p0, v2, Ljy2;->a0:Ljava/lang/Object;

    .line 77
    .line 78
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 79
    .line 80
    .line 81
    move-result-object p0

    .line 82
    iput-object p0, v2, Ljy2;->b0:Ljava/lang/Object;

    .line 83
    .line 84
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 85
    .line 86
    .line 87
    move-result-object p0

    .line 88
    iput-object p0, v2, Ljy2;->Z:Ljava/lang/Object;

    .line 89
    .line 90
    invoke-virtual {v2}, Ljy2;->a()Lrd;

    .line 91
    .line 92
    .line 93
    move-result-object p0

    .line 94
    return-object p0

    .line 95
    :cond_0
    const-string p0, "Null mimeType"

    .line 96
    .line 97
    invoke-static {p0}, Lkk;->n(Ljava/lang/String;)V

    .line 98
    .line 99
    .line 100
    const/4 p0, 0x0

    .line 101
    return-object p0
.end method
