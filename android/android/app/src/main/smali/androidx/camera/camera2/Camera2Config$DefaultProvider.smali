.class public final Landroidx/camera/camera2/Camera2Config$DefaultProvider;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ltw;


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public getCameraXConfig()Luw;
    .locals 2

    .line 1
    new-instance p0, Lhs;

    .line 2
    .line 3
    invoke-direct {p0}, Lhs;-><init>()V

    .line 4
    .line 5
    .line 6
    new-instance v0, Lxp;

    .line 7
    .line 8
    const/4 v1, 0x1

    .line 9
    invoke-direct {v0, v1}, Lxp;-><init>(B)V

    .line 10
    .line 11
    .line 12
    sget-object v1, Luw;->X:Lce;

    .line 13
    .line 14
    iget-object v0, v0, Lxp;->X:Lcu1;

    .line 15
    .line 16
    invoke-virtual {v0, v1, p0}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 17
    .line 18
    .line 19
    new-instance p0, Lso;

    .line 20
    .line 21
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 22
    .line 23
    .line 24
    sget-object v1, Luw;->Y:Lce;

    .line 25
    .line 26
    invoke-virtual {v0, v1, p0}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 27
    .line 28
    .line 29
    new-instance p0, Lto;

    .line 30
    .line 31
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 32
    .line 33
    .line 34
    sget-object v1, Luw;->Z:Lce;

    .line 35
    .line 36
    invoke-virtual {v0, v1, p0}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 37
    .line 38
    .line 39
    sget-object p0, Luw;->h0:Lce;

    .line 40
    .line 41
    sget-object v1, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 42
    .line 43
    invoke-virtual {v0, p0, v1}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 44
    .line 45
    .line 46
    new-instance p0, Luw;

    .line 47
    .line 48
    invoke-static {v0}, Li02;->d(Lb50;)Li02;

    .line 49
    .line 50
    .line 51
    move-result-object v0

    .line 52
    invoke-direct {p0, v0}, Luw;-><init>(Li02;)V

    .line 53
    .line 54
    .line 55
    return-object p0
.end method
