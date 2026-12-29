.class public abstract Lxc;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:Lmj3;


# direct methods
.method static constructor <clinit>()V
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
    const/4 v2, 0x5

    .line 11
    invoke-direct {v1, v2}, Lnd3;-><init>(B)V

    .line 12
    .line 13
    .line 14
    new-instance v2, Lmj3;

    .line 15
    .line 16
    const-string v3, "Auth.GOOGLE_SIGN_IN_API"

    .line 17
    .line 18
    invoke-direct {v2, v3, v1, v0}, Lmj3;-><init>(Ljava/lang/String;Lnd3;Lgw1;)V

    .line 19
    .line 20
    .line 21
    sput-object v2, Lxc;->a:Lmj3;

    .line 22
    .line 23
    return-void
.end method
