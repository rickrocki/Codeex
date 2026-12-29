.class public final Lpb0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Ljava/lang/String;

.field public final b:Lgr0;

.field public c:J

.field public d:J


# direct methods
.method public constructor <init>(Ljava/io/File;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p2, p0, Lpb0;->a:Ljava/lang/String;

    .line 5
    .line 6
    new-instance p2, Lgr0;

    .line 7
    .line 8
    invoke-direct {p2, p1}, Lgr0;-><init>(Ljava/io/File;)V

    .line 9
    .line 10
    .line 11
    iput-object p2, p0, Lpb0;->b:Lgr0;

    .line 12
    .line 13
    const-wide/16 p1, -0x1

    .line 14
    .line 15
    iput-wide p1, p0, Lpb0;->c:J

    .line 16
    .line 17
    iput-wide p1, p0, Lpb0;->d:J

    .line 18
    .line 19
    return-void
.end method


# virtual methods
.method public final a()J
    .locals 4

    .line 1
    iget-wide v0, p0, Lpb0;->d:J

    .line 2
    .line 3
    const-wide/16 v2, 0x0

    .line 4
    .line 5
    cmp-long v2, v0, v2

    .line 6
    .line 7
    if-gez v2, :cond_0

    .line 8
    .line 9
    iget-object v0, p0, Lpb0;->b:Lgr0;

    .line 10
    .line 11
    iget-object v0, v0, Lgr0;->a:Ljava/io/File;

    .line 12
    .line 13
    invoke-virtual {v0}, Ljava/io/File;->lastModified()J

    .line 14
    .line 15
    .line 16
    move-result-wide v0

    .line 17
    iput-wide v0, p0, Lpb0;->d:J

    .line 18
    .line 19
    :cond_0
    return-wide v0
.end method
