.class public abstract Lzt;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:Lds1;

.field public static final b:Lds1;

.field public static final c:Lds1;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    sget-object v0, Lds1;->c:Ljava/util/HashMap;

    .line 2
    .line 3
    const-string v0, "androidx.camera.camera2.pipe.extensionMode"

    .line 4
    .line 5
    const-class v1, Ljava/lang/Integer;

    .line 6
    .line 7
    invoke-static {v1, v0}, Luj3;->b(Ljava/lang/Class;Ljava/lang/String;)Lds1;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    sput-object v0, Lzt;->a:Lds1;

    .line 12
    .line 13
    const-string v0, "androidx.camera.camera2.pipe.captureRequestTag"

    .line 14
    .line 15
    const-class v1, Ljava/lang/Object;

    .line 16
    .line 17
    invoke-static {v1, v0}, Luj3;->b(Ljava/lang/Class;Ljava/lang/String;)Lds1;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    sput-object v0, Lzt;->b:Lds1;

    .line 22
    .line 23
    const-string v0, "androidx.camera.camera2.pipe.ignore3ARequiredParameters"

    .line 24
    .line 25
    const-class v1, Ljava/lang/Boolean;

    .line 26
    .line 27
    invoke-static {v1, v0}, Luj3;->b(Ljava/lang/Class;Ljava/lang/String;)Lds1;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    sput-object v0, Lzt;->c:Lds1;

    .line 32
    .line 33
    return-void
.end method
