.class public abstract Lnu2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:Lds1;

.field public static final b:Lds1;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    sget-object v0, Lds1;->c:Ljava/util/HashMap;

    .line 2
    .line 3
    const-string v0, "camerax.tag_bundle"

    .line 4
    .line 5
    const-class v1, Lmu2;

    .line 6
    .line 7
    invoke-static {v1, v0}, Luj3;->b(Ljava/lang/Class;Ljava/lang/String;)Lds1;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    sput-object v0, Lnu2;->a:Lds1;

    .line 12
    .line 13
    const-string v0, "use_case_camera_state.tag"

    .line 14
    .line 15
    const-class v1, Ljava/lang/Integer;

    .line 16
    .line 17
    invoke-static {v1, v0}, Luj3;->b(Ljava/lang/Class;Ljava/lang/String;)Lds1;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    sput-object v0, Lnu2;->b:Lds1;

    .line 22
    .line 23
    return-void
.end method
