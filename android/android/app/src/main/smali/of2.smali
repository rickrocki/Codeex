.class public abstract Lof2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:J

.field public static final b:J

.field public static final c:J

.field public static final d:J

.field public static final e:[Lti0;


# direct methods
.method static constructor <clinit>()V
    .locals 4

    .line 1
    sget-object v0, Lti0;->X:La24;

    .line 2
    .line 3
    const/16 v0, 0xa

    .line 4
    .line 5
    sget-object v1, Lwi0;->Z:Lwi0;

    .line 6
    .line 7
    invoke-static {v0, v1}, Lrz3;->f(ILwi0;)J

    .line 8
    .line 9
    .line 10
    move-result-wide v0

    .line 11
    sput-wide v0, Lof2;->a:J

    .line 12
    .line 13
    const/16 v0, 0x1e

    .line 14
    .line 15
    sget-object v1, Lwi0;->a0:Lwi0;

    .line 16
    .line 17
    invoke-static {v0, v1}, Lrz3;->f(ILwi0;)J

    .line 18
    .line 19
    .line 20
    move-result-wide v2

    .line 21
    sput-wide v2, Lof2;->b:J

    .line 22
    .line 23
    const/16 v0, 0x1f4

    .line 24
    .line 25
    sget-object v2, Lwi0;->Y:Lwi0;

    .line 26
    .line 27
    invoke-static {v0, v2}, Lrz3;->f(ILwi0;)J

    .line 28
    .line 29
    .line 30
    move-result-wide v2

    .line 31
    sput-wide v2, Lof2;->c:J

    .line 32
    .line 33
    sput-wide v2, Lof2;->d:J

    .line 34
    .line 35
    const/4 v0, 0x2

    .line 36
    invoke-static {v0, v1}, Lrz3;->f(ILwi0;)J

    .line 37
    .line 38
    .line 39
    move-result-wide v2

    .line 40
    new-instance v0, Lti0;

    .line 41
    .line 42
    invoke-direct {v0, v2, v3}, Lti0;-><init>(J)V

    .line 43
    .line 44
    .line 45
    const/4 v2, 0x5

    .line 46
    invoke-static {v2, v1}, Lrz3;->f(ILwi0;)J

    .line 47
    .line 48
    .line 49
    move-result-wide v1

    .line 50
    new-instance v3, Lti0;

    .line 51
    .line 52
    invoke-direct {v3, v1, v2}, Lti0;-><init>(J)V

    .line 53
    .line 54
    .line 55
    filled-new-array {v0, v3}, [Lti0;

    .line 56
    .line 57
    .line 58
    move-result-object v0

    .line 59
    sput-object v0, Lof2;->e:[Lti0;

    .line 60
    .line 61
    return-void
.end method
