.class public abstract Lqf1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:[I


# direct methods
.method static constructor <clinit>()V
    .locals 6

    .line 1
    sget-object v0, Lli3;->a:[J

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    aget-wide v2, v0, v1

    .line 5
    .line 6
    const-wide/16 v4, -0x100

    .line 7
    .line 8
    and-long/2addr v2, v4

    .line 9
    const-wide/16 v4, 0xff

    .line 10
    .line 11
    or-long/2addr v2, v4

    .line 12
    aput-wide v2, v0, v1

    .line 13
    .line 14
    new-array v0, v1, [I

    .line 15
    .line 16
    sput-object v0, Lqf1;->a:[I

    .line 17
    .line 18
    return-void
.end method
