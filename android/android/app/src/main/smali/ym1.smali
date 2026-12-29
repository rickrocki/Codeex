.class public Lym1;
.super Lb73;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final f:Lsw0;


# instance fields
.field public final d:Lvn2;

.field public e:Z


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lsw0;

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    invoke-direct {v0, v1}, Lsw0;-><init>(B)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lym1;->f:Lsw0;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>()V
    .locals 2

    .line 1
    invoke-direct {p0}, Lb73;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lvn2;

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    invoke-direct {v0, v1}, Lvn2;-><init>(I)V

    .line 8
    .line 9
    .line 10
    iput-object v0, p0, Lym1;->d:Lvn2;

    .line 11
    .line 12
    iput-boolean v1, p0, Lym1;->e:Z

    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public final b()V
    .locals 8

    .line 1
    iget-object p0, p0, Lym1;->d:Lvn2;

    .line 2
    .line 3
    invoke-virtual {p0}, Lvn2;->c()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x0

    .line 8
    move v2, v1

    .line 9
    :goto_0
    const/4 v3, 0x0

    .line 10
    if-ge v2, v0, :cond_3

    .line 11
    .line 12
    invoke-virtual {p0, v2}, Lvn2;->d(I)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object v4

    .line 16
    check-cast v4, Lwm1;

    .line 17
    .line 18
    iget-object v5, v4, Lwm1;->l:Lof3;

    .line 19
    .line 20
    invoke-virtual {v5}, Lof3;->c()Z

    .line 21
    .line 22
    .line 23
    const/4 v6, 0x1

    .line 24
    iput-boolean v6, v5, Lof3;->c:Z

    .line 25
    .line 26
    iget-object v7, v4, Lwm1;->n:Lxm1;

    .line 27
    .line 28
    if-eqz v7, :cond_0

    .line 29
    .line 30
    invoke-virtual {v4, v7}, Lwm1;->i(Lnx1;)V

    .line 31
    .line 32
    .line 33
    :cond_0
    iget-object v7, v5, Lof3;->a:Lwm1;

    .line 34
    .line 35
    if-eqz v7, :cond_2

    .line 36
    .line 37
    if-ne v7, v4, :cond_1

    .line 38
    .line 39
    iput-object v3, v5, Lof3;->a:Lwm1;

    .line 40
    .line 41
    iput-boolean v6, v5, Lof3;->d:Z

    .line 42
    .line 43
    iput-boolean v1, v5, Lof3;->b:Z

    .line 44
    .line 45
    iput-boolean v1, v5, Lof3;->c:Z

    .line 46
    .line 47
    iput-boolean v1, v5, Lof3;->e:Z

    .line 48
    .line 49
    add-int/lit8 v2, v2, 0x1

    .line 50
    .line 51
    goto :goto_0

    .line 52
    :cond_1
    const-string p0, "Attempting to unregister the wrong listener"

    .line 53
    .line 54
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 55
    .line 56
    .line 57
    return-void

    .line 58
    :cond_2
    const-string p0, "No listener register"

    .line 59
    .line 60
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 61
    .line 62
    .line 63
    return-void

    .line 64
    :cond_3
    iget v0, p0, Lvn2;->Z:I

    .line 65
    .line 66
    iget-object v2, p0, Lvn2;->Y:[Ljava/lang/Object;

    .line 67
    .line 68
    move v4, v1

    .line 69
    :goto_1
    if-ge v4, v0, :cond_4

    .line 70
    .line 71
    aput-object v3, v2, v4

    .line 72
    .line 73
    add-int/lit8 v4, v4, 0x1

    .line 74
    .line 75
    goto :goto_1

    .line 76
    :cond_4
    iput v1, p0, Lvn2;->Z:I

    .line 77
    .line 78
    iput-boolean v1, p0, Lvn2;->W:Z

    .line 79
    .line 80
    return-void
.end method
