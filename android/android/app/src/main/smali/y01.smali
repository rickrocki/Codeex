.class public final Ly01;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final c:Ly01;


# instance fields
.field public final a:Lhw1;

.field public final b:Landroid/os/Looper;


# direct methods
.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Lhw1;

    .line 2
    .line 3
    const/16 v1, 0x8

    .line 4
    .line 5
    invoke-direct {v0, v1}, Lhw1;-><init>(B)V

    .line 6
    .line 7
    .line 8
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    new-instance v2, Ly01;

    .line 13
    .line 14
    invoke-direct {v2, v0, v1}, Ly01;-><init>(Lhw1;Landroid/os/Looper;)V

    .line 15
    .line 16
    .line 17
    sput-object v2, Ly01;->c:Ly01;

    .line 18
    .line 19
    return-void
.end method

.method public constructor <init>(Lhw1;Landroid/os/Looper;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Ly01;->a:Lhw1;

    .line 5
    .line 6
    iput-object p2, p0, Ly01;->b:Landroid/os/Looper;

    .line 7
    .line 8
    return-void
.end method
