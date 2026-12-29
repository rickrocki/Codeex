.class public final Lkf2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final d:Lkf2;

.field public static final e:Lkf2;

.field public static final f:Lkf2;


# instance fields
.field public final a:S

.field public final b:Z

.field public final c:Z


# direct methods
.method static constructor <clinit>()V
    .locals 7

    .line 1
    new-instance v0, Lkf2;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const-wide/16 v2, 0x0

    .line 5
    .line 6
    invoke-direct {v0, v1, v2, v3, v1}, Lkf2;-><init>(ZJZ)V

    .line 7
    .line 8
    .line 9
    sput-object v0, Lkf2;->d:Lkf2;

    .line 10
    .line 11
    new-instance v0, Lkf2;

    .line 12
    .line 13
    const-wide/16 v4, 0x1f4

    .line 14
    .line 15
    const/4 v6, 0x1

    .line 16
    invoke-direct {v0, v6, v4, v5, v1}, Lkf2;-><init>(ZJZ)V

    .line 17
    .line 18
    .line 19
    sput-object v0, Lkf2;->e:Lkf2;

    .line 20
    .line 21
    new-instance v0, Lkf2;

    .line 22
    .line 23
    const-wide/16 v4, 0x64

    .line 24
    .line 25
    invoke-direct {v0, v6, v4, v5, v1}, Lkf2;-><init>(ZJZ)V

    .line 26
    .line 27
    .line 28
    new-instance v0, Lkf2;

    .line 29
    .line 30
    invoke-direct {v0, v1, v2, v3, v6}, Lkf2;-><init>(ZJZ)V

    .line 31
    .line 32
    .line 33
    sput-object v0, Lkf2;->f:Lkf2;

    .line 34
    .line 35
    return-void
.end method

.method public constructor <init>(ZJZ)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-boolean p1, p0, Lkf2;->b:Z

    .line 5
    .line 6
    long-to-int p2, p2

    .line 7
    iput-short p2, p0, Lkf2;->a:S

    .line 8
    .line 9
    if-eqz p4, :cond_0

    .line 10
    .line 11
    xor-int/lit8 p1, p1, 0x1

    .line 12
    .line 13
    const-string p2, "shouldRetry must be false when completeWithoutFailure is set to true"

    .line 14
    .line 15
    invoke-static {p2, p1}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 16
    .line 17
    .line 18
    :cond_0
    iput-boolean p4, p0, Lkf2;->c:Z

    .line 19
    .line 20
    return-void
.end method
