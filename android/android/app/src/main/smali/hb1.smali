.class public final Lhb1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:Lnb1;


# direct methods
.method static constructor <clinit>()V
    .locals 6

    .line 1
    new-instance v0, Landroid/util/Size;

    .line 2
    .line 3
    const/16 v1, 0x280

    .line 4
    .line 5
    const/16 v2, 0x1e0

    .line 6
    .line 7
    invoke-direct {v0, v1, v2}, Landroid/util/Size;-><init>(II)V

    .line 8
    .line 9
    .line 10
    sget-object v1, Lgw1;->Y:Lgw1;

    .line 11
    .line 12
    new-instance v2, Lee2;

    .line 13
    .line 14
    sget-object v3, Ldn2;->c:Landroid/util/Size;

    .line 15
    .line 16
    invoke-direct {v2, v3}, Lee2;-><init>(Landroid/util/Size;)V

    .line 17
    .line 18
    .line 19
    new-instance v3, Lde2;

    .line 20
    .line 21
    const/4 v4, 0x0

    .line 22
    const/4 v5, 0x0

    .line 23
    invoke-direct {v3, v1, v2, v4, v5}, Lde2;-><init>(Lgw1;Lee2;Lb70;I)V

    .line 24
    .line 25
    .line 26
    new-instance v1, Lgb1;

    .line 27
    .line 28
    invoke-direct {v1, v5}, Lgb1;-><init>(B)V

    .line 29
    .line 30
    .line 31
    sget-object v2, Lrc1;->v:Lce;

    .line 32
    .line 33
    iget-object v1, v1, Lgb1;->X:Lcu1;

    .line 34
    .line 35
    invoke-virtual {v1, v2, v0}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 36
    .line 37
    .line 38
    sget-object v0, Lm33;->I:Lce;

    .line 39
    .line 40
    const/4 v2, 0x1

    .line 41
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 42
    .line 43
    .line 44
    move-result-object v2

    .line 45
    invoke-virtual {v1, v0, v2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 46
    .line 47
    .line 48
    sget-object v0, Lrc1;->q:Lce;

    .line 49
    .line 50
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 51
    .line 52
    .line 53
    move-result-object v2

    .line 54
    invoke-virtual {v1, v0, v2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 55
    .line 56
    .line 57
    sget-object v0, Lrc1;->y:Lce;

    .line 58
    .line 59
    invoke-virtual {v1, v0, v3}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 60
    .line 61
    .line 62
    sget-object v0, Lzi0;->d:Lzi0;

    .line 63
    .line 64
    invoke-virtual {v0, v0}, Lzi0;->equals(Ljava/lang/Object;)Z

    .line 65
    .line 66
    .line 67
    move-result v2

    .line 68
    if-eqz v2, :cond_0

    .line 69
    .line 70
    sget-object v2, Lpc1;->p:Lce;

    .line 71
    .line 72
    invoke-virtual {v1, v2, v0}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 73
    .line 74
    .line 75
    new-instance v0, Lnb1;

    .line 76
    .line 77
    invoke-static {v1}, Li02;->d(Lb50;)Li02;

    .line 78
    .line 79
    .line 80
    move-result-object v1

    .line 81
    invoke-direct {v0, v1}, Lnb1;-><init>(Li02;)V

    .line 82
    .line 83
    .line 84
    sput-object v0, Lhb1;->a:Lnb1;

    .line 85
    .line 86
    return-void

    .line 87
    :cond_0
    const-string v0, "ImageAnalysis currently only supports SDR"

    .line 88
    .line 89
    invoke-static {v0}, Lyt2;->e(Ljava/lang/String;)V

    .line 90
    .line 91
    .line 92
    return-void
.end method
