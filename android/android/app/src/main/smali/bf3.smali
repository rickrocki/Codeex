.class public final Lbf3;
.super Lz01;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lgw2;


# static fields
.field public static final k:Lmj3;

.field public static final l:Lmj3;


# direct methods
.method static synthetic constructor <clinit>()V
    .locals 4

    .line 1
    new-instance v0, Lgw1;

    .line 2
    .line 3
    const/16 v1, 0x8

    .line 4
    .line 5
    invoke-direct {v0, v1}, Lgw1;-><init>(B)V

    .line 6
    .line 7
    .line 8
    new-instance v1, Lnd3;

    .line 9
    .line 10
    const/4 v2, 0x2

    .line 11
    invoke-direct {v1, v2}, Lnd3;-><init>(B)V

    .line 12
    .line 13
    .line 14
    new-instance v2, Lmj3;

    .line 15
    .line 16
    const-string v3, "ClientTelemetry.API"

    .line 17
    .line 18
    invoke-direct {v2, v3, v1, v0}, Lmj3;-><init>(Ljava/lang/String;Lnd3;Lgw1;)V

    .line 19
    .line 20
    .line 21
    sput-object v2, Lbf3;->k:Lmj3;

    .line 22
    .line 23
    new-instance v0, Lgw1;

    .line 24
    .line 25
    const/16 v1, 0x8

    .line 26
    .line 27
    invoke-direct {v0, v1}, Lgw1;-><init>(B)V

    .line 28
    .line 29
    .line 30
    new-instance v1, Lnd3;

    .line 31
    .line 32
    const/4 v2, 0x3

    .line 33
    invoke-direct {v1, v2}, Lnd3;-><init>(B)V

    .line 34
    .line 35
    .line 36
    new-instance v2, Lmj3;

    .line 37
    .line 38
    const-string v3, "ModuleInstall.API"

    .line 39
    .line 40
    invoke-direct {v2, v3, v1, v0}, Lmj3;-><init>(Ljava/lang/String;Lnd3;Lgw1;)V

    .line 41
    .line 42
    .line 43
    sput-object v2, Lbf3;->l:Lmj3;

    .line 44
    .line 45
    return-void
.end method


# virtual methods
.method public final varargs d([Lc02;)Lf24;
    .locals 6

    .line 1
    array-length v0, p1

    .line 2
    const/4 v1, 0x0

    .line 3
    const/4 v2, 0x1

    .line 4
    if-lez v0, :cond_0

    .line 5
    .line 6
    move v3, v2

    .line 7
    goto :goto_0

    .line 8
    :cond_0
    move v3, v1

    .line 9
    :goto_0
    const-string v4, "Please provide at least one OptionalModuleApi."

    .line 10
    .line 11
    invoke-static {v4, v3}, Lmv3;->a(Ljava/lang/String;Z)V

    .line 12
    .line 13
    .line 14
    move v3, v1

    .line 15
    :goto_1
    if-ge v3, v0, :cond_1

    .line 16
    .line 17
    aget-object v4, p1, v3

    .line 18
    .line 19
    const-string v5, "Requested API must not be null."

    .line 20
    .line 21
    invoke-static {v4, v5}, Lmv3;->g(Ljava/lang/Object;Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    add-int/lit8 v3, v3, 0x1

    .line 25
    .line 26
    goto :goto_1

    .line 27
    :cond_1
    invoke-static {p1}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    .line 28
    .line 29
    .line 30
    move-result-object p1

    .line 31
    invoke-static {p1, v1}, Lg7;->b(Ljava/util/List;Z)Lg7;

    .line 32
    .line 33
    .line 34
    move-result-object p1

    .line 35
    iget-object v0, p1, Lg7;->W:Ljava/util/ArrayList;

    .line 36
    .line 37
    invoke-interface {v0}, Ljava/util/List;->isEmpty()Z

    .line 38
    .line 39
    .line 40
    move-result v0

    .line 41
    if-eqz v0, :cond_2

    .line 42
    .line 43
    new-instance p0, Lft1;

    .line 44
    .line 45
    invoke-direct {p0, v1, v2}, Lft1;-><init>(IZ)V

    .line 46
    .line 47
    .line 48
    invoke-static {p0}, Ljy3;->d(Ljava/lang/Object;)Lf24;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    return-object p0

    .line 53
    :cond_2
    invoke-static {}, Lnv2;->b()Lnv2;

    .line 54
    .line 55
    .line 56
    move-result-object v0

    .line 57
    sget-object v2, Lgj3;->a:Lrq0;

    .line 58
    .line 59
    filled-new-array {v2}, [Lrq0;

    .line 60
    .line 61
    .line 62
    move-result-object v2

    .line 63
    iput-object v2, v0, Lnv2;->a:[Lrq0;

    .line 64
    .line 65
    const/16 v2, 0x6aa5

    .line 66
    .line 67
    iput-short v2, v0, Lnv2;->c:S

    .line 68
    .line 69
    iput-boolean v1, v0, Lnv2;->b:Z

    .line 70
    .line 71
    new-instance v2, Lsr2;

    .line 72
    .line 73
    const/4 v3, 0x7

    .line 74
    invoke-direct {v2, p0, p1, v3}, Lsr2;-><init>(Lz01;Lo0;B)V

    .line 75
    .line 76
    .line 77
    iput-object v2, v0, Lnv2;->d:Ljava/lang/Object;

    .line 78
    .line 79
    invoke-virtual {v0}, Lnv2;->a()Lnv2;

    .line 80
    .line 81
    .line 82
    move-result-object p1

    .line 83
    invoke-virtual {p0, v1, p1}, Lz01;->c(ILnv2;)Lf24;

    .line 84
    .line 85
    .line 86
    move-result-object p0

    .line 87
    return-object p0
.end method

.method public final e(Lfw2;)Lf24;
    .locals 2

    .line 1
    invoke-static {}, Lnv2;->b()Lnv2;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    sget-object v1, Lfp1;->a:Lrq0;

    .line 6
    .line 7
    filled-new-array {v1}, [Lrq0;

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    iput-object v1, v0, Lnv2;->a:[Lrq0;

    .line 12
    .line 13
    const/4 v1, 0x0

    .line 14
    iput-boolean v1, v0, Lnv2;->b:Z

    .line 15
    .line 16
    new-instance v1, Ll13;

    .line 17
    .line 18
    invoke-direct {v1, p1}, Ll13;-><init>(Ljava/lang/Object;)V

    .line 19
    .line 20
    .line 21
    iput-object v1, v0, Lnv2;->d:Ljava/lang/Object;

    .line 22
    .line 23
    invoke-virtual {v0}, Lnv2;->a()Lnv2;

    .line 24
    .line 25
    .line 26
    move-result-object p1

    .line 27
    const/4 v0, 0x2

    .line 28
    invoke-virtual {p0, v0, p1}, Lz01;->c(ILnv2;)Lf24;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    return-object p0
.end method
